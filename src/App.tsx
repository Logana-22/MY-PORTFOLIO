import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ImageLightbox, type LightboxPayload } from './components/ImageLightbox';
import { LoadingCurtain } from './components/LoadingCurtain';
import { Navbar } from './components/Navbar';
import { useHashRouter } from './hooks/useHashRouter';
import { AboutPage } from './pages/AboutPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { StoryPage } from './pages/StoryPage';
import { ToolkitPage } from './pages/ToolkitPage';

const DoorsPage = lazy(() =>
  import('./pages/DoorsPage').then((m) => ({ default: m.DoorsPage }))
);

export function App() {
  const { route, navigate, goBack } = useHashRouter();
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 680);
    return () => window.clearTimeout(timer);
  }, []);

  const renderPage = () => {
    if (route === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (route === '/doors') {
      return (
        <Suspense
          fallback={
            <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#B7B0A4]">
              Preparing Architectural Doors...
            </div>
          }
        >
          <DoorsPage onNavigate={navigate} />
        </Suspense>
      );
    }
    if (route === '/about') {
      return <AboutPage onNavigate={navigate} onOpenLightbox={setLightbox} />;
    }
    if (route === '/projects') {
      return <ProjectsPage onNavigate={navigate} />;
    }
    if (route.startsWith('/projects/')) {
      const id = route.replace('/projects/', '');
      return <ProjectDetailPage projectId={id} onNavigate={navigate} />;
    }
    if (route === '/skills') {
      return <ToolkitPage onNavigate={navigate} />;
    }
    if (route === '/achievements') {
      return <AchievementsPage onNavigate={navigate} onOpenLightbox={setLightbox} />;
    }
    if (route === '/story') {
      return <StoryPage onNavigate={navigate} onOpenLightbox={setLightbox} />;
    }
    if (route === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#121318] text-[#F2EDE4]">
        <LoadingCurtain visible={loading} />
        <AmbientBackdrop />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar currentRoute={route} onNavigate={navigate} onBack={() => goBack('/doors')} />

          <main className="flex-1">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderPage()}
            </motion.div>
          </main>
        </div>

        <ImageLightbox payload={lightbox} onClose={() => setLightbox(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
