import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle, CheckCircle, Volume2, Share2, RotateCcw, ShieldAlert, ShieldCheck, Info } from 'lucide-react';

export default function ResultsPage() {
  const { currentResult, setPage, voiceEnabled } = useApp();

  useEffect(() => {
    if (voiceEnabled && currentResult && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        currentResult.isSafe
          ? `Safe! All ingredients in ${currentResult.productName} are safe for ${currentResult.profileName}.`
          : `Warning! ${currentResult.unsafeIngredients.length} unsafe ingredient${currentResult.unsafeIngredients.length > 1 ? 's' : ''} found in ${currentResult.productName}. ${currentResult.unsafeIngredients.map(u => u.ingredient).join(', ')}.`
      );
      utterance.rate = 0.9;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
      return () => speechSynthesis.cancel();
    }
  }, [currentResult, voiceEnabled]);

  if (!currentResult) {
    return (
      <div className="flex flex-col min-h-full items-center justify-center px-5 pb-24">
        <p className="text-slate-500">No result to display</p>
        <button onClick={() => setPage('scanner')} className="mt-4 text-emerald-500 font-medium">
          Go to Scanner
        </button>
      </div>
    );
  }

  const { isSafe, unsafeIngredients, ingredients, productName, profileName } = currentResult;

  const speakResult = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const text = isSafe
        ? `Safe! All ingredients in ${productName} are safe for ${profileName}.`
        : `Warning! ${unsafeIngredients.length} unsafe ingredients found. ${unsafeIngredients.map(u => `${u.ingredient} contains ${u.category}`).join('. ')}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
    }
  };

  const shareResult = async () => {
    const text = isSafe
      ? `✅ SAFE: ${productName} is safe for ${profileName} profile.`
      : `⚠️ UNSAFE: ${productName} has ${unsafeIngredients.length} unsafe ingredient(s) for ${profileName} profile: ${unsafeIngredients.map(u => u.ingredient).join(', ')}`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: 'TrustIssues Result', text });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(text);
    }
  };

  const unsafeSet = new Set(unsafeIngredients.map(u => u.ingredient.toLowerCase()));

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Result Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`px-5 pt-12 pb-8 ${
          isSafe
            ? 'bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700'
            : 'bg-gradient-to-br from-red-500 via-red-600 to-rose-700'
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => setPage('scanner')} className="text-white/80 hover:text-white">
            <ArrowLeft size={22} />
          </button>
          <div className="flex gap-2">
            <button onClick={speakResult} className="p-2 rounded-full bg-white/20 text-white">
              <Volume2 size={18} />
            </button>
            <button onClick={shareResult} className="p-2 rounded-full bg-white/20 text-white">
              <Share2 size={18} />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="text-center"
        >
          {isSafe ? (
            <ShieldCheck className="mx-auto text-white mb-3" size={72} strokeWidth={1.5} />
          ) : (
            <ShieldAlert className="mx-auto text-white mb-3" size={72} strokeWidth={1.5} />
          )}
          
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-black text-white tracking-tight"
          >
            {isSafe ? 'SAFE' : 'UNSAFE'}
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/80 mt-2 text-sm"
          >
            {isSafe
              ? 'All ingredients verified safe for your profile'
              : `${unsafeIngredients.length} problematic ingredient${unsafeIngredients.length > 1 ? 's' : ''} found`
            }
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Product Info */}
      <div className="px-5 -mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-lg border border-slate-100 dark:border-slate-700"
        >
          <p className="text-xs text-slate-500 uppercase tracking-wide">Product</p>
          <p className="font-bold text-slate-800 dark:text-white text-lg mt-0.5">{productName}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 px-2 py-1 rounded-full">
              Profile: {profileName}
            </span>
            <span className="text-xs text-slate-400">
              {new Date(currentResult.timestamp).toLocaleString()}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Unsafe Ingredients */}
      {!isSafe && (
        <div className="px-5 mt-6">
          <h2 className="font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
            <AlertTriangle size={18} className="text-red-500" />
            Unsafe Ingredients
          </h2>
          <div className="space-y-3">
            {unsafeIngredients.map((ui, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className={`rounded-2xl p-4 border-l-4 ${
                  ui.severity === 'high'
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-500'
                    : ui.severity === 'medium'
                    ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-500'
                    : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white capitalize">{ui.ingredient}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Category: <span className="font-medium text-slate-700 dark:text-slate-300">{ui.category}</span>
                    </p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                    ui.severity === 'high'
                      ? 'bg-red-200 text-red-800'
                      : ui.severity === 'medium'
                      ? 'bg-orange-200 text-orange-800'
                      : 'bg-yellow-200 text-yellow-800'
                  }`}>
                    {ui.severity} risk
                  </span>
                </div>
                
                {ui.alternatives && ui.alternatives.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mb-1">✨ Safer Alternatives:</p>
                    <div className="flex flex-wrap gap-1">
                      {ui.alternatives.map(alt => (
                        <span key={alt} className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-2 py-1 rounded-full">
                          {alt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Full Ingredient List */}
      <div className="px-5 mt-6">
        <h2 className="font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
          <Info size={18} className="text-blue-500" />
          All Ingredients ({ingredients.length})
        </h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700"
        >
          <div className="flex flex-wrap gap-1.5">
            {ingredients.map((ing, i) => {
              const isUnsafe = unsafeSet.has(ing.toLowerCase());
              return (
                <span
                  key={i}
                  className={`px-2.5 py-1.5 rounded-lg text-sm ${
                    isUnsafe
                      ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 font-bold ring-2 ring-red-300 dark:ring-red-700'
                      : 'bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {isUnsafe && '⚠️ '}{ing}
                </span>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Safe message */}
      {isSafe && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="px-5 mt-6"
        >
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-4 border border-emerald-200 dark:border-emerald-800 text-center">
            <CheckCircle className="mx-auto text-emerald-500 mb-2" size={32} />
            <p className="font-semibold text-emerald-800 dark:text-emerald-200">All Clear!</p>
            <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">
              None of the {ingredients.length} ingredients match your dietary restrictions.
            </p>
          </div>
        </motion.div>
      )}

      {/* Action Buttons */}
      <div className="px-5 mt-6 mb-4 flex gap-3">
        <button
          onClick={() => setPage('scanner')}
          className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
        >
          <RotateCcw size={18} />
          Scan Another
        </button>
        <button
          onClick={() => setPage('home')}
          className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-5 py-3.5 rounded-2xl font-medium"
        >
          Home
        </button>
      </div>
    </div>
  );
}
