import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { DietaryProfile, ScanResult, AppPage } from '../types';

interface AppState {
  profiles: DietaryProfile[];
  activeProfileId: string | null;
  scanHistory: ScanResult[];
  currentPage: AppPage;
  currentResult: ScanResult | null;
  editingProfile: DietaryProfile | null;
  isOffline: boolean;
  offlineQueue: ScanResult[];
  voiceEnabled: boolean;
  highContrast: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
}

interface AppContextType extends AppState {
  setPage: (page: AppPage) => void;
  addProfile: (profile: DietaryProfile) => void;
  updateProfile: (profile: DietaryProfile) => void;
  deleteProfile: (id: string) => void;
  setActiveProfile: (id: string) => void;
  getActiveProfile: () => DietaryProfile | null;
  addScanResult: (result: ScanResult) => void;
  clearHistory: () => void;
  setCurrentResult: (result: ScanResult | null) => void;
  setEditingProfile: (profile: DietaryProfile | null) => void;
  toggleVoice: () => void;
  toggleHighContrast: () => void;
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
}

const AppContext = createContext<AppContextType | null>(null);

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [profiles, setProfiles] = useState<DietaryProfile[]>(() => 
    loadFromStorage('ti_profiles', [])
  );
  const [activeProfileId, setActiveProfileIdState] = useState<string | null>(() =>
    loadFromStorage('ti_activeProfile', null)
  );
  const [scanHistory, setScanHistory] = useState<ScanResult[]>(() =>
    loadFromStorage('ti_history', [])
  );
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [currentResult, setCurrentResult] = useState<ScanResult | null>(null);
  const [editingProfile, setEditingProfile] = useState<DietaryProfile | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [offlineQueue, setOfflineQueue] = useState<ScanResult[]>(() =>
    loadFromStorage('ti_offlineQueue', [])
  );
  const [voiceEnabled, setVoiceEnabled] = useState(() =>
    loadFromStorage('ti_voice', false)
  );
  const [highContrast, setHighContrast] = useState(() =>
    loadFromStorage('ti_highContrast', false)
  );
  const [fontSize, setFontSizeState] = useState<'normal' | 'large' | 'xlarge'>(() =>
    loadFromStorage('ti_fontSize', 'normal')
  );

  // Persist to localStorage
  useEffect(() => { saveToStorage('ti_profiles', profiles); }, [profiles]);
  useEffect(() => { saveToStorage('ti_activeProfile', activeProfileId); }, [activeProfileId]);
  useEffect(() => { saveToStorage('ti_history', scanHistory); }, [scanHistory]);
  useEffect(() => { saveToStorage('ti_voice', voiceEnabled); }, [voiceEnabled]);
  useEffect(() => { saveToStorage('ti_highContrast', highContrast); }, [highContrast]);
  useEffect(() => { saveToStorage('ti_fontSize', fontSize); }, [fontSize]);

  // Online/offline detection
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      // Sync offline queue
      const queue = loadFromStorage<ScanResult[]>('ti_offlineQueue', []);
      if (queue.length > 0) {
        setScanHistory(prev => [...queue, ...prev]);
        setOfflineQueue([]);
        saveToStorage('ti_offlineQueue', []);
      }
    };
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const setPage = useCallback((page: AppPage) => setCurrentPage(page), []);

  const addProfile = useCallback((profile: DietaryProfile) => {
    setProfiles(prev => [...prev, profile]);
    if (!activeProfileId) setActiveProfileIdState(profile.id);
  }, [activeProfileId]);

  const updateProfile = useCallback((profile: DietaryProfile) => {
    setProfiles(prev => prev.map(p => p.id === profile.id ? profile : p));
  }, []);

  const deleteProfile = useCallback((id: string) => {
    setProfiles(prev => prev.filter(p => p.id !== id));
    if (activeProfileId === id) {
      setActiveProfileIdState(null);
    }
  }, [activeProfileId]);

  const setActiveProfile = useCallback((id: string) => {
    setActiveProfileIdState(id);
  }, []);

  const getActiveProfile = useCallback((): DietaryProfile | null => {
    return profiles.find(p => p.id === activeProfileId) || profiles[0] || null;
  }, [profiles, activeProfileId]);

  const addScanResult = useCallback((result: ScanResult) => {
    if (isOffline) {
      const newQueue = [result, ...offlineQueue];
      setOfflineQueue(newQueue);
      saveToStorage('ti_offlineQueue', newQueue);
    } else {
      setScanHistory(prev => [result, ...prev].slice(0, 100));
    }
  }, [isOffline, offlineQueue]);

  const clearHistory = useCallback(() => {
    setScanHistory([]);
  }, []);

  const toggleVoice = useCallback(() => setVoiceEnabled(v => !v), []);
  const toggleHighContrast = useCallback(() => setHighContrast(v => !v), []);
  const setFontSize = useCallback((size: 'normal' | 'large' | 'xlarge') => setFontSizeState(size), []);

  return (
    <AppContext.Provider value={{
      profiles,
      activeProfileId,
      scanHistory,
      currentPage,
      currentResult,
      editingProfile,
      isOffline,
      offlineQueue,
      voiceEnabled,
      highContrast,
      fontSize,
      setPage,
      addProfile,
      updateProfile,
      deleteProfile,
      setActiveProfile,
      getActiveProfile,
      addScanResult,
      clearHistory,
      setCurrentResult,
      setEditingProfile,
      toggleVoice,
      toggleHighContrast,
      setFontSize,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
