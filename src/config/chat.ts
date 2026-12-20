// Single configuration constants for the FitLife AI Assistant & MCP backend (n8n).
// Browser requests go through our Express proxy (/api/chat and /api/mcp/status)
// so n8n CORS restrictions cannot block visitors.
// IMPORTANT: If you ever call N8N_WEBHOOK_URL directly from a static frontend,
// the n8n webhook node MUST have CORS enabled for this site's domain.
// Do not hardcode API keys or secrets in the frontend.
export const N8N_WEBHOOK_URL =
  'https://agent78.app.n8n.cloud/webhook/1efc0e68-5dc7-42f9-95c3-80568fc99f11/chat';

export const N8N_MCP_SERVER_URL =
  'https://agent78.app.n8n.cloud/mcp/04c12d1d-b77c-489c-a780-059cbe2e2bda';

export const CHAT_API_ENDPOINT = '/api/chat';
export const MCP_STATUS_ENDPOINT = '/api/mcp/status';

export const CHAT_REQUEST_TIMEOUT_MS = 60_000;
export const CHAT_SESSION_STORAGE_KEY = 'fitlife-chat-session-id';
export const CHAT_MESSAGES_STORAGE_KEY = 'fitlife-chat-messages';
