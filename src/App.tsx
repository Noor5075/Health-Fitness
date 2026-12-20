import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { FloatingChatButton } from '@/src/components/FloatingChatButton';
import { HomePage } from '@/src/pages/HomePage';
import { ClassesMembershipsPage } from '@/src/pages/ClassesMembershipsPage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { AssistantPage } from '@/src/pages/AssistantPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { useTheme } from '@/src/hooks/useTheme';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== '/memberships') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const isAssistantRoute = pathname === '/assistant';

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 text-sm font-semibold text-white"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <ScrollToTop />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/classes" element={<ClassesMembershipsPage initialSection="classes" />} />
          <Route
            path="/memberships"
            element={<ClassesMembershipsPage initialSection="memberships" />}
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAssistantRoute && <Footer />}
      <FloatingChatButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
