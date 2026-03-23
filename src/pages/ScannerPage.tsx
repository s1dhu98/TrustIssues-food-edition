import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Barcode, FileText, Zap, Search, ChevronDown } from 'lucide-react';
import { sampleProducts } from '../data/sampleProducts';
import { analyzeIngredients, parseIngredients } from '../utils/ingredientAnalyzer';
import { ScanResult, Product } from '../types';

type ScanMode = 'barcode' | 'ocr' | 'manual' | 'browse';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function ScannerPage() {
  const { setPage, getActiveProfile, addScanResult, setCurrentResult } = useApp();
  const [mode, setMode] = useState<ScanMode>('browse');
  const [scanning, setScanning] = useState(false);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [ocrText, setOcrText] = useState('');
  const [productName, setProductName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showProducts, setShowProducts] = useState(true);
  const scanTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const activeProfile = getActiveProfile();

  const filteredProducts = sampleProducts.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    return () => {
      if (scanTimeoutRef.current) clearTimeout(scanTimeoutRef.current);
    };
  }, []);

  const processIngredients = (ingredients: string[], productLabel: string) => {
    if (!activeProfile) return;

    setScanning(true);

    // Simulate processing delay
    scanTimeoutRef.current = setTimeout(() => {
      const result = analyzeIngredients(
        ingredients,
        activeProfile.allergens,
        activeProfile.dietaryPreferences,
        activeProfile.customRestrictions
      );

      const scanResult: ScanResult = {
        id: generateId(),
        profileId: activeProfile.id,
        profileName: activeProfile.name,
        productName: productLabel,
        ingredients,
        isSafe: result.isSafe,
        unsafeIngredients: result.unsafeIngredients,
        timestamp: Date.now(),
        synced: navigator.onLine,
      };

      addScanResult(scanResult);
      setCurrentResult(scanResult);
      setScanning(false);
      setPage('results');
    }, 1500 + Math.random() * 1000);
  };

  const handleProductSelect = (product: Product) => {
    processIngredients(product.ingredients, `${product.brand} - ${product.name}`);
  };

  const handleBarcodeScan = () => {
    const product = sampleProducts.find(p => p.barcode === barcodeInput.trim());
    if (product) {
      processIngredients(product.ingredients, `${product.brand} - ${product.name}`);
    } else {
      // Simulate unknown product
      processIngredients(
        ['unknown ingredients - please use OCR mode'],
        `Unknown Product (${barcodeInput})`
      );
    }
  };

  const handleOCRScan = () => {
    if (!ocrText.trim()) return;
    const ingredients = parseIngredients(ocrText);
    processIngredients(ingredients, productName || 'Manual OCR Scan');
  };

  if (!activeProfile) {
    return (
      <div className="flex flex-col min-h-full items-center justify-center px-5 pb-24">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No Profile Set</h2>
        <p className="text-slate-500 text-center mb-6">Please create a dietary profile before scanning</p>
        <button
          onClick={() => setPage('profiles')}
          className="bg-violet-500 text-white px-8 py-3 rounded-2xl font-semibold"
        >
          Create Profile
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setPage('home')} className="text-white/80 hover:text-white">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-white font-bold text-lg">Scan Food</h1>
          <div className="w-6" />
        </div>
        <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
          <span className="text-lg">{activeProfile.icon}</span>
          <span className="text-white text-sm font-medium">{activeProfile.name}</span>
          <span className="text-emerald-200 text-xs ml-auto">
            {activeProfile.allergens.length + activeProfile.dietaryPreferences.length} restrictions
          </span>
        </div>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {scanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-16 h-16 rounded-full border-4 border-emerald-500 border-t-transparent mb-6"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-white font-bold text-lg mb-1">Analyzing Ingredients...</p>
              <p className="text-emerald-400 text-sm text-center">Checking against your profile</p>
            </motion.div>
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '80%' }}
              transition={{ duration: 2, ease: 'easeInOut' }}
              className="h-1 bg-emerald-500 rounded-full mt-6 max-w-xs"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mode Tabs */}
      <div className="px-5 pt-4">
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-2xl p-1">
          {[
            { id: 'browse' as ScanMode, icon: Search, label: 'Browse' },
            { id: 'barcode' as ScanMode, icon: Barcode, label: 'Barcode' },
            { id: 'ocr' as ScanMode, icon: FileText, label: 'OCR' },
            { id: 'manual' as ScanMode, icon: Zap, label: 'Quick' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                mode === tab.id
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Browse Mode */}
      {mode === 'browse' && (
        <div className="flex-1 px-5 pt-4">
          <div className="relative mb-4">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            onClick={() => setShowProducts(!showProducts)}
            className="flex items-center gap-2 mb-3 text-sm text-slate-500"
          >
            <ChevronDown size={16} className={`transition-transform ${showProducts ? '' : '-rotate-90'}`} />
            Sample Products ({filteredProducts.length})
          </button>

          {showProducts && (
            <div className="space-y-2 overflow-y-auto max-h-[50vh]">
              {filteredProducts.map((product, i) => (
                <motion.button
                  key={product.barcode}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => handleProductSelect(product)}
                  className="w-full bg-white dark:bg-slate-800 rounded-xl p-3.5 shadow-sm border border-slate-100 dark:border-slate-700 text-left hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center text-lg">
                      {product.category === 'Snacks' ? '🍪' :
                       product.category === 'Spreads' ? '🥜' :
                       product.category === 'Pasta' ? '🍝' :
                       product.category === 'Frozen' ? '🧊' :
                       product.category === 'Dairy' ? '🥛' :
                       product.category === 'Ready Meals' ? '🍜' :
                       product.category === 'Bakery' ? '🍞' :
                       product.category === 'Beverages' ? '🥤' :
                       product.category === 'Dips' ? '🫕' :
                       product.category === 'Confectionery' ? '🍫' :
                       product.category === 'Condiments' ? '🫙' : '📦'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-slate-800 dark:text-white truncate">{product.name}</p>
                      <p className="text-xs text-slate-500">{product.brand} • {product.ingredients.length} ingredients</p>
                    </div>
                    <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 px-2 py-1 rounded-lg">{product.category}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Barcode Mode */}
      {mode === 'barcode' && (
        <div className="flex-1 px-5 pt-6">
          <div className="bg-slate-900 rounded-2xl p-6 mb-6 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-4 border-2 border-dashed border-emerald-400 rounded-lg" />
              <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-red-500 animate-pulse" />
            </div>
            <div className="relative text-center py-8">
              <Barcode className="mx-auto text-emerald-400 mb-3" size={48} />
              <p className="text-white text-sm">Camera scanner simulated</p>
              <p className="text-slate-400 text-xs mt-1">Enter barcode manually below</p>
            </div>
          </div>

          <input
            type="text"
            value={barcodeInput}
            onChange={e => setBarcodeInput(e.target.value)}
            placeholder="Enter barcode number..."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-3"
          />

          <p className="text-xs text-slate-400 mb-4">
            Try: {sampleProducts.slice(0, 3).map(p => p.barcode).join(', ')}
          </p>

          <button
            onClick={handleBarcodeScan}
            disabled={!barcodeInput.trim()}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-500/20 disabled:opacity-40"
          >
            Look Up Product
          </button>
        </div>
      )}

      {/* OCR Mode */}
      {mode === 'ocr' && (
        <div className="flex-1 px-5 pt-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-4 mb-4 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">📸 OCR Simulation</p>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
              Paste or type the ingredient list from the packaging. In a real app, this would use Google Cloud Vision API.
            </p>
          </div>

          <input
            type="text"
            value={productName}
            onChange={e => setProductName(e.target.value)}
            placeholder="Product name (optional)"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-3"
          />

          <textarea
            value={ocrText}
            onChange={e => setOcrText(e.target.value)}
            placeholder="Paste ingredient list here...&#10;&#10;Example: enriched wheat flour, sugar, palm oil, cocoa powder, soy lecithin, eggs, milk powder, salt, natural flavors, baking soda"
            rows={6}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none mb-4"
          />

          <button
            onClick={handleOCRScan}
            disabled={!ocrText.trim()}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-500/20 disabled:opacity-40"
          >
            Analyze Ingredients
          </button>
        </div>
      )}

      {/* Manual/Quick Mode */}
      {mode === 'manual' && (
        <div className="flex-1 px-5 pt-6">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Quick-check specific ingredients against your profile
          </p>

          <textarea
            value={ocrText}
            onChange={e => setOcrText(e.target.value)}
            placeholder="Type ingredients separated by commas...&#10;&#10;Example: peanuts, milk, wheat flour, soy sauce"
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none mb-4"
          />

          <button
            onClick={() => {
              if (!ocrText.trim()) return;
              const ingredients = ocrText.split(',').map(s => s.trim()).filter(Boolean);
              processIngredients(ingredients, 'Quick Check');
            }}
            disabled={!ocrText.trim()}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-500/20 disabled:opacity-40"
          >
            Quick Check
          </button>

          <div className="mt-6 bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-200 dark:border-amber-800">
            <p className="text-xs text-amber-700 dark:text-amber-300">
              💡 <strong>Tip:</strong> For best results, use the Browse or OCR mode. Quick check works best for verifying a few specific ingredients.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
