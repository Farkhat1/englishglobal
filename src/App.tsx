import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { VideoModal } from './components/VideoModal';
import { ConsultationModal } from './components/ConsultationModal';

// Pages imports
import { Home } from './pages/Home';
import { VideoCatalog } from './pages/VideoCatalog';
import { VideoDetails } from './pages/VideoDetails';
import { ProgramsCatalog } from './pages/ProgramsCatalog';
import { ProgramDetails } from './pages/ProgramDetails';
import { UniversitiesCatalog } from './pages/UniversitiesCatalog';
import { UniversityDetails } from './pages/UniversityDetails';
import { PackagesPage } from './pages/PackagesPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { ArticleCatalog } from './pages/ArticleCatalog';
import { ArticleDetails } from './pages/ArticleDetails';
import { FAQPage } from './pages/FAQPage';
import { ContactsPage } from './pages/ContactsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { OfferPage } from './pages/OfferPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { NotFound } from './pages/NotFound';

// Scroll to top helper on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Layout wrapper to handle conditional header/footer
const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen text-[#172033]">
      {!isAdmin && <Header onOpenConsultation={() => setIsConsultationOpen(true)} />}
      <div className="flex-grow">
        {children}
      </div>
      {!isAdmin && <Footer />}
      <ConsultationModal isOpen={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <LayoutWrapper>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/videos" element={<VideoCatalog />} />
            <Route path="/videos/:slug" element={<VideoDetails />} />
            <Route path="/programs" element={<ProgramsCatalog />} />
            <Route path="/programs/:slug" element={<ProgramDetails />} />
            <Route path="/universities" element={<UniversitiesCatalog />} />
            <Route path="/universities/:slug" element={<UniversityDetails />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/articles" element={<ArticleCatalog />} />
            <Route path="/articles/:slug" element={<ArticleDetails />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/offer" element={<OfferPage />} />

            {/* Admin route */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* 404 route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </LayoutWrapper>

        {/* Global modal overlays */}
        <VideoModal />
        <ToastContainer />
      </Router>
    </AppProvider>
  );
}
