import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { ArrowLeft, Volume2, VolumeX, Sun, Moon, Type, Shield, Heart, Code, Globe } from 'lucide-react';

export default function SettingsPage() {
  const { setPage, voiceEnabled, toggleVoice, highContrast, toggleHighContrast, fontSize, setFontSize, profiles, scanHistory } = useApp();

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setPage('home')} className="text-white/80 hover:text-white">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-white font-bold text-lg">Settings</h1>
          <div className="w-6" />
        </div>
      </div>

      <div className="flex-1 px-5 pt-4 space-y-4">
        {/* Accessibility Section */}
        <div>
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">Accessibility</h2>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 divide-y divide-slate-100 dark:divide-slate-700">
            {/* Voice Output */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between p-4"
            >
              <div className="flex items-center gap-3">
                {voiceEnabled ? <Volume2 size={20} className="text-emerald-500" /> : <VolumeX size={20} className="text-slate-400" />}
                <div>
                  <p className="font-medium text-slate-800 dark:text-white text-sm">Voice Output</p>
                  <p className="text-xs text-slate-500">Read results aloud</p>
                </div>
              </div>
              <button
                onClick={toggleVoice}
                className={`w-12 h-7 rounded-full transition-colors ${voiceEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <motion.div
                  animate={{ x: voiceEnabled ? 22 : 2 }}
                  className="w-5 h-5 bg-white rounded-full shadow-sm"
                />
              </button>
            </motion.div>

            {/* High Contrast */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                {highContrast ? <Sun size={20} className="text-amber-500" /> : <Moon size={20} className="text-slate-400" />}
                <div>
                  <p className="font-medium text-slate-800 dark:text-white text-sm">High Contrast</p>
                  <p className="text-xs text-slate-500">Enhanced visibility</p>
                </div>
              </div>
              <button
                onClick={toggleHighContrast}
                className={`w-12 h-7 rounded-full transition-colors ${highContrast ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <motion.div
                  animate={{ x: highContrast ? 22 : 2 }}
                  className="w-5 h-5 bg-white rounded-full shadow-sm"
                />
              </button>
            </div>

            {/* Font Size */}
            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Type size={20} className="text-blue-500" />
                <div>
                  <p className="font-medium text-slate-800 dark:text-white text-sm">Font Size</p>
                  <p className="text-xs text-slate-500">Adjust text size</p>
                </div>
              </div>
              <div className="flex bg-slate-100 dark:bg-slate-700 rounded-xl p-1">
                {[
                  { id: 'normal' as const, label: 'A', size: 'text-sm' },
                  { id: 'large' as const, label: 'A', size: 'text-base' },
                  { id: 'xlarge' as const, label: 'A', size: 'text-lg' },
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setFontSize(f.id)}
                    className={`flex-1 py-2 rounded-lg ${f.size} font-medium transition-all ${
                      fontSize === f.id
                        ? 'bg-white dark:bg-slate-600 text-blue-600 shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div>
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">Your Data</h2>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-xl">
                <Shield className="mx-auto text-violet-500 mb-1" size={24} />
                <p className="text-2xl font-bold text-slate-800 dark:text-white">{profiles.length}</p>
                <p className="text-xs text-slate-500">Profiles</p>
              </div>
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-xl">
                <Globe className="mx-auto text-blue-500 mb-1" size={24} />
                <p className="text-2xl font-bold text-slate-800 dark:text-white">{scanHistory.length}</p>
                <p className="text-xs text-slate-500">Scans</p>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div>
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">About</h2>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 divide-y divide-slate-100 dark:divide-slate-700">
            <div className="flex items-center gap-3 p-4">
              <Heart size={20} className="text-pink-500" />
              <div>
                <p className="font-medium text-slate-800 dark:text-white text-sm">TrustIssues – Food Edition</p>
                <p className="text-xs text-slate-500">Version 1.0.0</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4">
              <Code size={20} className="text-slate-400" />
              <div>
                <p className="font-medium text-slate-800 dark:text-white text-sm">Tech Stack</p>
                <p className="text-xs text-slate-500">React, TypeScript, Tailwind CSS, Framer Motion</p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                This app helps individuals with food allergies, celiac disease, or strict dietary preferences 
                verify whether packaged food is safe for them. It uses advanced ingredient analysis with 
                hash maps for O(1) lookups, trie data structures for fast matching, and fuzzy string matching 
                for ingredient variations.
              </p>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-4 border border-emerald-200 dark:border-emerald-800 mb-4">
          <h3 className="font-semibold text-emerald-800 dark:text-emerald-200 text-sm mb-3">🔧 Features</h3>
          <ul className="space-y-2">
            {[
              'Multiple dietary profiles (self, family members)',
              'Product browsing with 15+ sample products',
              'Barcode scanning simulation',
              'OCR ingredient text analysis',
              'Real-time ingredient verification',
              'Voice output (TTS) for results',
              'Offline queue support',
              'Comprehensive allergen database',
              'Fuzzy matching for ingredient variations',
              'Safer alternative suggestions',
              'Scan history with filtering',
            ].map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-emerald-700 dark:text-emerald-300">
                <span className="text-emerald-500 mt-0.5">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
