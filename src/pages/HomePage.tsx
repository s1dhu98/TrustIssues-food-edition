import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Camera, Settings, Users, History, Shield, WifiOff, Volume2, VolumeX } from 'lucide-react';

export default function HomePage() {
  const { setPage, getActiveProfile, isOffline, voiceEnabled, toggleVoice, scanHistory, offlineQueue, setCurrentResult } = useApp();
  const activeProfile = getActiveProfile();
  const recentScans = scanHistory.slice(0, 3);

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 px-5 pt-12 pb-8">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-emerald-400 blur-3xl" />
          <div className="absolute bottom-4 left-4 w-24 h-24 rounded-full bg-teal-400 blur-3xl" />
        </div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Logo" className="w-10 h-10 rounded-xl" />
              <div>
                <h1 className="text-white font-bold text-lg tracking-tight">TrustIssues</h1>
                <p className="text-emerald-400 text-xs font-medium">Food Edition</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isOffline && (
                <div className="flex items-center gap-1 bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full text-xs">
                  <WifiOff size={12} />
                  <span>Offline</span>
                </div>
              )}
              <button onClick={toggleVoice} className="p-2 rounded-full bg-white/10 text-white">
                {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
            </div>
          </div>

          {activeProfile ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/10"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{activeProfile.icon}</span>
                <div className="flex-1">
                  <p className="text-white/60 text-xs">Active Profile</p>
                  <p className="text-white font-semibold">{activeProfile.name}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {activeProfile.allergens.slice(0, 3).map(a => (
                      <span key={a} className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded-full">{a}</span>
                    ))}
                    {activeProfile.dietaryPreferences.slice(0, 2).map(p => (
                      <span key={p} className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded-full">{p}</span>
                    ))}
                    {(activeProfile.allergens.length + activeProfile.dietaryPreferences.length) > 5 && (
                      <span className="text-[10px] text-white/40">+{activeProfile.allergens.length + activeProfile.dietaryPreferences.length - 5} more</span>
                    )}
                  </div>
                </div>
                <button onClick={() => setPage('profiles')} className="text-white/60 hover:text-white">
                  <Users size={18} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setPage('profiles')}
              className="w-full bg-emerald-500/20 border-2 border-dashed border-emerald-500/40 rounded-2xl p-4 text-center"
            >
              <Shield className="mx-auto text-emerald-400 mb-2" size={24} />
              <p className="text-white font-medium text-sm">Set Up Your Profile</p>
              <p className="text-emerald-400/80 text-xs mt-1">Add your dietary restrictions to get started</p>
            </motion.button>
          )}
        </div>
      </div>

      {/* Main Actions */}
      <div className="px-5 -mt-4">
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setPage('scanner')}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl p-5 shadow-lg shadow-emerald-500/25 flex items-center gap-4"
        >
          <div className="bg-white/20 rounded-xl p-3">
            <Camera size={28} />
          </div>
          <div className="text-left flex-1">
            <p className="font-bold text-lg">Scan Food</p>
            <p className="text-emerald-100 text-sm">Barcode or ingredient label</p>
          </div>
          <div className="text-emerald-200">→</div>
        </motion.button>
      </div>

      {/* Quick Actions */}
      <div className="px-5 mt-6">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Users, label: 'Profiles', page: 'profiles' as const, color: 'from-violet-500 to-purple-600' },
            { icon: History, label: 'History', page: 'history' as const, color: 'from-blue-500 to-indigo-600' },
            { icon: Settings, label: 'Settings', page: 'settings' as const, color: 'from-orange-500 to-red-500' },
          ].map((item, i) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage(item.page)}
              className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center gap-2"
            >
              <div className={`bg-gradient-to-br ${item.color} p-2.5 rounded-xl text-white`}>
                <item.icon size={20} />
              </div>
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Offline Queue */}
      {offlineQueue.length > 0 && (
        <div className="px-5 mt-6">
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <WifiOff size={16} className="text-amber-600" />
              <span className="text-sm font-semibold text-amber-800 dark:text-amber-200">Queued Offline</span>
            </div>
            <p className="text-xs text-amber-600 dark:text-amber-400">{offlineQueue.length} scan(s) will sync when online</p>
          </div>
        </div>
      )}

      {/* Recent Scans */}
      {recentScans.length > 0 && (
        <div className="px-5 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-slate-800 dark:text-white">Recent Scans</h2>
            <button onClick={() => setPage('history')} className="text-emerald-500 text-xs font-medium">View All →</button>
          </div>
          <div className="space-y-2">
            {recentScans.map((scan, i) => (
              <motion.button
                key={scan.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                onClick={() => { setCurrentResult(scan); setPage('results'); }}
                className="w-full bg-white dark:bg-slate-800 rounded-xl p-3 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-3 text-left"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${scan.isSafe ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                  {scan.isSafe ? '✓' : '✗'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{scan.productName}</p>
                  <p className="text-xs text-slate-500">{new Date(scan.timestamp).toLocaleDateString()}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${scan.isSafe ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                  {scan.isSafe ? 'SAFE' : 'UNSAFE'}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="px-5 mt-6 mb-4">
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">💡 Quick Tips</h3>
          <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <li>• Set up your profile first for accurate results</li>
            <li>• Scan barcodes for instant product lookup</li>
            <li>• Use OCR mode when barcodes aren't available</li>
            <li>• Results are cached for offline access</li>
          </ul>
        </div>
      </div>
    </div>
  );
}


