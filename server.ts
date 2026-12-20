import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Defaults to the FitLife n8n cloud endpoints; override anytime via .env / Secrets.
const N8N_CHAT_WEBHOOK_URL =
  process.env.N8N_CHAT_WEBHOOK_URL?.trim() ||
  'https://agent78.app.n8n.cloud/webhook/1efc0e68-5dc7-42f9-95c3-80568fc99f11/chat';

const N8N_MCP_SERVER_URL =
  process.env.N8N_MCP_SERVER_URL?.trim() ||
  'https://agent78.app.n8n.cloud/mcp/04c12d1d-b77c-489c-a780-059cbe2e2bda';

const CHAT_TIMEOUT_MS = 60_000;
const MCP_TIMEOUT_MS = 10_000;
const MCP_CACHE_TTL_MS = 30_000;

interface McpToolSummary {
  name: string;
  description: string;
}

interface McpStatusResponse {
  connected: boolean;
  serverName: string | null;
  serverVersion: string | null;
  tools: McpToolSummary[];
  checkedAt: string;
  error?: string;
}

let cachedMcpStatus: { expiresAt: number; value: McpStatusResponse } | null = null;

function parseSseOrJson(raw: string): unknown {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Handle Streamable HTTP SSE payloads (`event: message\ndata: {...}`).
  const dataLines = trimmed
    .split(/\r?\n/)
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).trim())
    .filter(Boolean);

  if (dataLines.length > 0) {
    const lastData = dataLines[dataLines.length - 1];
    try {
      return JSON.parse(lastData);
    } catch {
      return null;
    }
  }

  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

async function fetchLiveMcpStatus(forceRefresh = false): Promise<McpStatusResponse> {
  if (!forceRefresh && cachedMcpStatus && Date.now() < cachedMcpStatus.expiresAt) {
    return cachedMcpStatus.value;
  }

  const checkedAt = new Date().toISOString();

  try {
    const initRes = await fetch(N8N_MCP_SERVER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          protocolVersion: '2024-11-05',
          capabilities: {},
          clientInfo: { name: 'fitlife-web', version: '1.0.0' },
        },
      }),
      signal: AbortSignal.timeout(MCP_TIMEOUT_MS),
    });

    if (!initRes.ok) {
      throw new Error(`MCP server returned HTTP ${initRes.status}`);
    }

    const mcpSessionId = initRes.headers.get('mcp-session-id');
    const initPayload = parseSseOrJson(await initRes.text()) as {
      result?: { serverInfo?: { name?: string; version?: string } };
    } | null;

    const serverName = initPayload?.result?.serverInfo?.name ?? 'n8n MCP Server';
    const serverVersion = initPayload?.result?.serverInfo?.version ?? null;

    const sessionHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    };
    if (mcpSessionId) {
      sessionHeaders['mcp-session-id'] = mcpSessionId;
    }

    // Complete MCP handshake notification (best-effort).
    await fetch(N8N_MCP_SERVER_URL, {
      method: 'POST',
      headers: sessionHeaders,
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'notifications/initialized',
      }),
      signal: AbortSignal.timeout(MCP_TIMEOUT_MS),
    }).catch(() => undefined);

    const toolsRes = await fetch(N8N_MCP_SERVER_URL, {
      method: 'POST',
      headers: sessionHeaders,
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/list',
        params: {},
      }),
      signal: AbortSignal.timeout(MCP_TIMEOUT_MS),
    });

    if (!toolsRes.ok) {
      throw new Error(`MCP tools/list returned HTTP ${toolsRes.status}`);
    }

    const toolsPayload = parseSseOrJson(await toolsRes.text()) as {
      result?: { tools?: Array<{ name?: unknown; description?: unknown }> };
    } | null;

    const tools: McpToolSummary[] = Array.isArray(toolsPayload?.result?.tools)
      ? toolsPayload.result.tools
          .filter((tool) => typeof tool?.name === 'string' && tool.name.length > 0)
          .map((tool) => ({
            name: String(tool.name),
            description: typeof tool.description === 'string' ? tool.description : '',
          }))
      : [];

    const value: McpStatusResponse = {
      connected: true,
      serverName,
      serverVersion,
      tools,
      checkedAt,
    };

    cachedMcpStatus = { expiresAt: Date.now() + MCP_CACHE_TTL_MS, value };
    return value;
  } catch (err) {
    const isTimeout =
      err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
    const value: McpStatusResponse = {
      connected: false,
      serverName: null,
      serverVersion: null,
      tools: [],
      checkedAt,
      error: isTimeout
        ? 'Timed out while reaching the n8n MCP server.'
        : 'Could not reach the n8n MCP server. Confirm the MCP workflow is active.',
    };
    cachedMcpStatus = { expiresAt: Date.now() + 10_000, value };
    return value;
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Handle malformed JSON request bodies cleanly.
  app.use((err: Error & { status?: number }, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
      res.status(400).json({ error: 'Invalid JSON payload.' });
      return;
    }
    next(err);
  });

  app.get('/api/mcp/status', async (req: Request, res: Response) => {
    const forceRefresh = req.query.refresh === '1' || req.query.refresh === 'true';
    const status = await fetchLiveMcpStatus(forceRefresh);
    res.json(status);
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as { sessionId?: unknown; chatInput?: unknown } | undefined;
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';
    const chatInput = typeof body?.chatInput === 'string' ? body.chatInput.trim() : '';

    if (!sessionId || sessionId.length > 128) {
      res.status(400).json({ error: 'A valid sessionId is required.' });
      return;
    }
    if (!chatInput || chatInput.length > 4000) {
      res.status(400).json({ error: 'Message must be between 1 and 4000 characters.' });
      return;
    }

    try {
      const upstream = await fetch(N8N_CHAT_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain, */*',
        },
        // Including action: 'sendMessage' supports both n8n Chat Trigger nodes and generic Webhook nodes.
        body: JSON.stringify({
          action: 'sendMessage',
          sessionId,
          chatInput,
        }),
        signal: AbortSignal.timeout(CHAT_TIMEOUT_MS),
      });

      const rawText = await upstream.text();
      let parsed: unknown = null;
      try {
        parsed = rawText ? JSON.parse(rawText) : null;
      } catch {
        parsed = null;
      }

      if (!upstream.ok) {
        const obj = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
        const message =
          typeof obj?.message === 'string'
            ? obj.message
            : `The n8n chat webhook responded with status ${upstream.status}.`;
        const hint = typeof obj?.hint === 'string' ? obj.hint : undefined;

        res.status(upstream.status === 404 ? 503 : 502).json({
          error:
            upstream.status === 404
              ? 'The FitLife n8n chat workflow is not active yet.'
              : message,
          hint:
            hint ??
            (upstream.status === 404
              ? 'Open your n8n chat workflow and toggle it Active so the production webhook URL accepts messages.'
              : undefined),
          upstreamStatus: upstream.status,
        });
        return;
      }

      if (parsed !== null) {
        res.json(parsed);
        return;
      }

      res.json({ output: rawText.trim() });
    } catch (err) {
      const isTimeout =
        err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
      res.status(isTimeout ? 504 : 502).json({
        error: isTimeout
          ? 'The assistant took longer than 60 seconds to respond. Please try again.'
          : 'Unable to reach the FitLife n8n chat webhook right now.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FitLife server running on http://localhost:${PORT}`);
  });
}

void startServer();
