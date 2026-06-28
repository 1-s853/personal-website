import { useState, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import SplashScreen from './components/splash/SplashScreen';
import { useTheme } from './hooks/useTheme';

function App() {
  const { theme, toggleTheme } = useTheme();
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
    return <SplashScreen onEnter={handleEnter} />;
  }

  return (
    <div className="app-shell">
      <Navbar userName={user?.name} theme={theme} onToggleTheme={toggleTheme} onLogout={handleLogout} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage userName={user?.name} />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
