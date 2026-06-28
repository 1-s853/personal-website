import { useState, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import SplashScreen from './components/splash/SplashScreen';

function App() {
  const [user, setUser] = useState(null);
  const [showSplash, setShowSplash] = useState(true);
  const [loading, setLoading] = useState(true);

  // 启动时检查 localStorage
  useEffect(() => {
    const stored = localStorage.getItem('zyz_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.name) {
          setUser(parsed);
          setShowSplash(false);
        }
      } catch {
        // 数据异常，重新走登录流程
      }
    }
    setLoading(false);
  }, []);

  const handleEnter = () => {
    const stored = localStorage.getItem('zyz_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      } catch {
        setUser({ name: '访客' });
      }
    } else {
      setUser({ name: '访客' });
    }
    setShowSplash(false);
  };

  // 加载中显示空白，避免闪烁
  if (loading) return null;

  if (showSplash) {
    return <SplashScreen onEnter={handleEnter} />;
  }

  return (
    <div className="app-shell">
      <Navbar userName={user?.name} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage userName={user?.name} />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
