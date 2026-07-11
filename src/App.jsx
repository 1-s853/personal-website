import { useState, useEffect, lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import { useTheme } from './hooks/useTheme';
import { useLanguage } from './hooks/useLanguage';

const SplashScreen = lazy(() => import('./components/splash/SplashScreen'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function PageLoader() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '60vh', color: 'var(--fg-muted)',
    }}>
      <div style={{
        width: 32, height: 32, border: '3px solid var(--border)',
        borderTopColor: 'var(--primary)', borderRadius: '50%',
        animation: 'spin 0.6s linear infinite',
      }} />
    </div>
  );
}

function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage } = useLanguage();
  const [user, setUser] = useState(null);
  const [showSplash, setShowSplash] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('zyz_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.name) {
          setUser(parsed);
          setShowSplash(false);
        }
      } catch { /* ignore */ }
    }
    setLoading(false);
  }, []);

  const handleEnter = () => {
    const stored = localStorage.getItem('zyz_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser({ name: '访客' });
      }
    } else {
      setUser({ name: '访客' });
    }
    setShowSplash(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('zyz_user');
    setUser(null);
    setShowSplash(true);
  };

  if (loading) return null;

  if (showSplash) {
    return (
      <Suspense fallback={null}>
        <SplashScreen lang={lang} onToggleLang={toggleLanguage} onEnter={handleEnter} />
      </Suspense>
    );
  }

  return (
    <div className="app-shell">
      <Navbar userName={user?.name} userAvatar={user?.avatar} theme={theme} onToggleTheme={toggleTheme} onLogout={handleLogout} />
      <main className="app-main">
        <Suspense fallback={<PageLoader />}>
          <Routes>
          <Route path="/" element={<HomePage userName={user?.name} />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  );
}

export default App;
