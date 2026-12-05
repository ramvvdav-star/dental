import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingActions } from './components/FloatingActions.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { DoctorsPage } from './pages/DoctorsPage.tsx';
import { TreatmentsPage } from './pages/TreatmentsPage.tsx';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage.tsx';
import { DentalImplantsPage } from './pages/DentalImplantsPage.tsx';
import { ResourcesPage } from './pages/ResourcesPage.tsx';
import { ArticleDetailPage } from './pages/ArticleDetailPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { AdminAppointmentsPage } from './pages/AdminAppointmentsPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollManager />
          <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-[#263442]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/doctors" element={<DoctorsPage />} />
                <Route path="/treatments" element={<TreatmentsPage />} />
                <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
                <Route path="/dental-implants" element={<DentalImplantsPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/resources/:slug" element={<ArticleDetailPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/admin" element={<AdminAppointmentsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <FloatingActions />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
