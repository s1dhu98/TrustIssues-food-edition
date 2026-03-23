import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, Clock, ShieldCheck, ShieldAlert, Filter } from 'lucide-react';
import { useState } from 'react';

export default function HistoryPage() {
  const { scanHistory, setPage, setCurrentResult, clearHistory } = useApp();
  const [filter, setFilter] = useState<'all' | 'safe' | 'unsafe'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = scanHistory.filter(s => {
    if (filter === 'safe') return s.isSafe;
    if (filter === 'unsafe') return !s.isSafe;
    return true;
  });

  const handleClear = () => {
    if (confirmClear) {
      clearHistory();
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
    }
  };

  const groupByDate = (results: typeof scanHistory) => {
    const groups: Record<string, typeof scanHistory> = {};
    results.forEach(r => {
      const date = new Date(r.timestamp).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
      });
      if (!groups[date]) groups[date] = [];
      groups[date].push(r);
    });
    return groups;
  };

  const groups = groupByDate(filtered);

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setPage('home')} className="text-white/80 hover:text-white">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-white font-bold text-lg">Scan History</h1>
          {scanHistory.length > 0 && (
            <button onClick={handleClear} className={`text-sm font-medium ${confirmClear ? 'text-red-300' : 'text-white/80'}`}>
              {confirmClear ? 'Confirm?' : <Trash2 size={18} />}
            </button>
          )}
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-white">{scanHistory.length}</p>
            <p className="text-xs text-blue-200">Total</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-emerald-300">{scanHistory.filter(s => s.isSafe).length}</p>
            <p className="text-xs text-blue-200">Safe</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-red-300">{scanHistory.filter(s => !s.isSafe).length}</p>
            <p className="text-xs text-blue-200">Unsafe</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex bg-white/10 rounded-xl p-1">
          {[
            { id: 'all' as const, label: 'All' },
            { id: 'safe' as const, label: 'Safe' },
            { id: 'unsafe' as const, label: 'Unsafe' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 ${
                filter === f.id ? 'bg-white text-blue-700 shadow-sm' : 'text-white/70'
              }`}
            >
              <Filter size={14} />
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 px-5 pt-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="mx-auto text-slate-300 mb-4" size={48} />
            <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-1">No History Yet</h3>
            <p className="text-sm text-slate-500">Your scan results will appear here</p>
            <button onClick={() => setPage('scanner')} className="mt-4 text-emerald-500 font-medium text-sm">
              Start Scanning →
            </button>
          </div>
        ) : (
          <AnimatePresence>
            {Object.entries(groups).map(([date, results]) => (
              <div key={date} className="mb-6">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{date}</p>
                <div className="space-y-2">
                  {results.map((scan, i) => (
                    <motion.button
                      key={scan.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => { setCurrentResult(scan); setPage('results'); }}
                      className="w-full bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 text-left hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          scan.isSafe
                            ? 'bg-emerald-100 dark:bg-emerald-900/30'
                            : 'bg-red-100 dark:bg-red-900/30'
                        }`}>
                          {scan.isSafe
                            ? <ShieldCheck className="text-emerald-600" size={24} />
                            : <ShieldAlert className="text-red-600" size={24} />
                          }
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-800 dark:text-white truncate">{scan.productName}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-slate-500">{scan.profileName}</span>
                            <span className="text-xs text-slate-300">•</span>
                            <span className="text-xs text-slate-500">
                              {new Date(scan.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          {!scan.isSafe && scan.unsafeIngredients.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {scan.unsafeIngredients.slice(0, 3).map((ui, j) => (
                                <span key={j} className="text-[10px] bg-red-100 dark:bg-red-900/20 text-red-600 px-1.5 py-0.5 rounded-full">
                                  {ui.category}
                                </span>
                              ))}
                              {scan.unsafeIngredients.length > 3 && (
                                <span className="text-[10px] text-slate-400">+{scan.unsafeIngredients.length - 3}</span>
                              )}
                            </div>
                          )}
                        </div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          scan.isSafe
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {scan.isSafe ? 'SAFE' : 'FAIL'}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
