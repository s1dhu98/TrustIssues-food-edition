import { AppProvider, useApp } from './context/AppContext';
import { AnimatePresence, motion } from 'framer-motion';
import { Home, Camera, Users, Clock, Settings } from 'lucide-react';
import HomePage from './pages/HomePage';
import ScannerPage from './pages/ScannerPage';
import ResultsPage from './pages/ResultsPage';
import ProfilesPage from './pages/ProfilesPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import type { AppPage } from './types';

function AppContent() {
  const { currentPage, setPage, highContrast, fontSize } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'scanner': return <ScannerPage />;
      case 'results': return <ResultsPage />;
      case 'profiles':
      case 'profile-edit':
        return <ProfilesPage />;
      case 'history': return <HistoryPage />;
      case 'settings': return <SettingsPage />;
      default: return <HomePage />;
    }
  };

  const navItems: { id: AppPage; icon: typeof Home; label: string }[] = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'scanner', icon: Camera, label: 'Scan' },
    { id: 'profiles', icon: Users, label: 'Profiles' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className={`relative min-h-dvh flex flex-col bg-slate-50 ${highContrast ? 'high-contrast' : ''} ${fontSize === 'large' ? 'font-large' : fontSize === 'xlarge' ? 'font-xlarge' : ''}`}>
      {/* Page Content */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="min-h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/80 backdrop-blur-xl border-t border-slate-200 px-2 pb-[env(safe-area-inset-bottom)] z-40">
        <div className="flex items-center justify-around py-1">
          {navItems.map(item => {
            const isActive = currentPage === item.id || 
              (item.id === 'profiles' && currentPage === 'profile-edit');
            return (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all min-w-[56px] ${
                  isActive
                    ? 'text-emerald-600'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div className="relative">
                  <item.icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-500 rounded-full"
                    />
                  )}
                </div>
                <span className={`text-[10px] mt-1 font-medium ${isActive ? 'text-emerald-600' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function OnboardingCheck() {
  const { profiles, setPage, currentPage } = useApp();
  const hasStarted = currentPage !== 'home' || profiles.length > 0;

  if (!hasStarted) {
    return (
      <div className="min-h-dvh flex flex-col bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
        {/* Onboarding Screen */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 10 }}
          >
            <img src="/images/logo.png" alt="TrustIssues" className="w-24 h-24 rounded-3xl shadow-2xl shadow-emerald-500/30 mx-auto mb-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-black text-white tracking-tight mb-2"
          >
            TrustIssues
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-emerald-400 font-semibold text-lg mb-8"
          >
            Food Edition
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-400 text-sm leading-relaxed max-w-xs mb-12"
          >
            Instantly verify if packaged food is safe for your dietary needs. 
            Scan, check, and eat with confidence.
          </motion.p>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {['🔍 Barcode Scan', '📝 OCR Labels', '⚡ Instant Check', '🔊 Voice Output', '📡 Offline Ready'].map(f => (
              <span key={f} className="bg-white/10 text-white/80 px-3 py-1.5 rounded-full text-xs">
                {f}
              </span>
            ))}
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPage('profiles')}
            className="w-full max-w-xs bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-emerald-500/30 pulse-glow"
          >
            Get Started
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-slate-500 text-xs mt-4"
          >
            Set up your dietary profile in seconds
          </motion.p>
        </div>

        {/* Bottom decoration */}
        <div className="h-16 bg-gradient-to-t from-emerald-900/20 to-transparent" />
      </div>
    );
  }

  return <AppContent />;
}

export default function App() {
  return (
    <AppProvider>
      <OnboardingCheck />
    </AppProvider>
  );
}
