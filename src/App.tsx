import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { HomePage } from './pages/HomePage';
import { StudioPage } from './pages/StudioPage';
import { PricingPage } from './pages/PricingPage';
import { StallDesignsPage } from './pages/StallDesignsPage';
import { BoothTypeDetailPage } from './pages/BoothTypeDetailPage';
import { BlogPage } from './pages/BlogPage';
import {
  AboutPage,
  ContactPage,
  FaqPage,
  PrivacyPage,
  TermsPage,
} from './pages/InfoPages';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    if (pathname === '/') {
      document.title = 'AMKP Exhibition — AI 3D Exhibition Stall Design From a Photo or Prompt';
    }
  }, [pathname, hash]);
  return null;
};

function AppShell() {
  const [demoOpen, setDemoOpen] = useState(false);
  const { pathname } = useLocation();
  const isStudio = pathname === '/studio';

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollManager />
      <Navbar onOpenDemo={() => setDemoOpen(true)} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenDemo={() => setDemoOpen(true)} />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/stall-designs" element={<StallDesignsPage />} />
          <Route path="/booth-types/:slug" element={<BoothTypeDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<HomePage onOpenDemo={() => setDemoOpen(true)} />} />
        </Routes>
      </div>
      {!isStudio && <Footer />}
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
