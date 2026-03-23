import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowLeft, Trash2, Edit2, Check, X } from 'lucide-react';
import { DietaryProfile } from '../types';
import { ALLERGEN_CATEGORIES, DIETARY_PREFERENCES, PROFILE_ICONS } from '../data/hazardRules';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function ProfilesPage() {
  const { profiles, activeProfileId, setPage, addProfile, updateProfile, deleteProfile, setActiveProfile } = useApp();
  const [showEditor, setShowEditor] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  // Editor state
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('👤');
  const [selectedAllergens, setSelectedAllergens] = useState<string[]>([]);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [customRestriction, setCustomRestriction] = useState('');
  const [customRestrictions, setCustomRestrictions] = useState<string[]>([]);

  const openEditor = (profile?: DietaryProfile) => {
    if (profile) {
      setEditingId(profile.id);
      setName(profile.name);
      setIcon(profile.icon);
      setSelectedAllergens([...profile.allergens]);
      setSelectedPreferences([...profile.dietaryPreferences]);
      setCustomRestrictions([...profile.customRestrictions]);
    } else {
      setEditingId(null);
      setName('');
      setIcon('👤');
      setSelectedAllergens([]);
      setSelectedPreferences([]);
      setCustomRestrictions([]);
    }
    setShowEditor(true);
  };

  const toggleAllergen = (a: string) => {
    setSelectedAllergens(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  };

  const togglePreference = (p: string) => {
    setSelectedPreferences(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  const addCustomRestriction = () => {
    const trimmed = customRestriction.trim();
    if (trimmed && !customRestrictions.includes(trimmed)) {
      setCustomRestrictions(prev => [...prev, trimmed]);
      setCustomRestriction('');
    }
  };

  const saveProfile = () => {
    if (!name.trim()) return;
    
    const profile: DietaryProfile = {
      id: editingId || generateId(),
      name: name.trim(),
      icon,
      allergens: selectedAllergens,
      dietaryPreferences: selectedPreferences,
      customRestrictions,
      isActive: true,
      createdAt: editingId ? (profiles.find(p => p.id === editingId)?.createdAt || Date.now()) : Date.now(),
    };

    if (editingId) {
      updateProfile(profile);
    } else {
      addProfile(profile);
    }
    setShowEditor(false);
  };

  const handleDelete = (id: string) => {
    if (confirmDelete === id) {
      deleteProfile(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  if (showEditor) {
    return (
      <div className="flex flex-col min-h-full bg-white dark:bg-slate-900 pb-24">
        {/* Editor Header */}
        <div className="bg-gradient-to-r from-violet-600 to-purple-700 px-5 pt-12 pb-6">
          <div className="flex items-center justify-between">
            <button onClick={() => setShowEditor(false)} className="text-white/80 hover:text-white flex items-center gap-1">
              <ArrowLeft size={20} />
              <span className="text-sm">Back</span>
            </button>
            <h1 className="text-white font-bold">{editingId ? 'Edit Profile' : 'New Profile'}</h1>
            <button onClick={saveProfile} disabled={!name.trim()} className="text-white font-semibold text-sm disabled:opacity-40">
              Save
            </button>
          </div>
        </div>

        <div className="flex-1 px-5 pt-6 space-y-6 overflow-y-auto">
          {/* Icon Selector */}
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-2">Icon</label>
            <div className="flex gap-2 flex-wrap">
              {PROFILE_ICONS.map(ic => (
                <button
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${
                    icon === ic 
                      ? 'bg-violet-100 dark:bg-violet-900 ring-2 ring-violet-500 scale-110' 
                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'
                  }`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-2">Profile Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g., Self, Child - Sarah, Partner"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          {/* Allergens */}
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-2">
              Allergens <span className="text-red-400 font-normal">(tap to select)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {ALLERGEN_CATEGORIES.map(a => (
                <button
                  key={a}
                  onClick={() => toggleAllergen(a)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedAllergens.includes(a)
                      ? 'bg-red-500 text-white shadow-sm shadow-red-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {selectedAllergens.includes(a) && '✓ '}{a}
                </button>
              ))}
            </div>
          </div>

          {/* Dietary Preferences */}
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-2">
              Dietary Preferences
            </label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_PREFERENCES.map(p => (
                <button
                  key={p}
                  onClick={() => togglePreference(p)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedPreferences.includes(p)
                      ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {selectedPreferences.includes(p) && '✓ '}{p}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Restrictions */}
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-2">
              Custom Restrictions
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customRestriction}
                onChange={e => setCustomRestriction(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addCustomRestriction()}
                placeholder="e.g., MSG, artificial colors"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <button
                onClick={addCustomRestriction}
                className="bg-violet-500 text-white px-4 rounded-xl hover:bg-violet-600"
              >
                <Plus size={20} />
              </button>
            </div>
            {customRestrictions.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {customRestrictions.map(cr => (
                  <span key={cr} className="bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 px-3 py-1.5 rounded-full text-sm flex items-center gap-1">
                    {cr}
                    <button onClick={() => setCustomRestrictions(prev => prev.filter(x => x !== cr))}>
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Save Button */}
          <button
            onClick={saveProfile}
            disabled={!name.trim()}
            className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-violet-500/30 disabled:opacity-40 disabled:shadow-none mb-8"
          >
            {editingId ? 'Update Profile' : 'Create Profile'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-700 px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setPage('home')} className="text-white/80 hover:text-white flex items-center gap-1">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-white font-bold text-lg">Dietary Profiles</h1>
          <div className="w-6" />
        </div>
        <p className="text-violet-200 text-sm">Manage profiles for yourself and family members</p>
      </div>

      <div className="flex-1 px-5 pt-4 space-y-3">
        <AnimatePresence>
          {profiles.map((profile, i) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border-2 transition-colors ${
                profile.id === activeProfileId
                  ? 'border-violet-500 shadow-violet-500/10'
                  : 'border-slate-100 dark:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <button onClick={() => setActiveProfile(profile.id)} className="text-3xl mt-1">{profile.icon}</button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-800 dark:text-white">{profile.name}</h3>
                    {profile.id === activeProfileId && (
                      <span className="bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-300 text-[10px] px-2 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                        <Check size={10} /> Active
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {profile.allergens.map(a => (
                      <span key={a} className="text-[10px] bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded-full">{a}</span>
                    ))}
                    {profile.dietaryPreferences.map(p => (
                      <span key={p} className="text-[10px] bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded-full">{p}</span>
                    ))}
                    {profile.customRestrictions.map(c => (
                      <span key={c} className="text-[10px] bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 px-1.5 py-0.5 rounded-full">{c}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEditor(profile)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDelete(profile.id)} className={`p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 ${confirmDelete === profile.id ? 'text-red-500' : 'text-slate-400'}`}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              {confirmDelete === profile.id && (
                <p className="text-xs text-red-500 mt-2 text-right">Tap again to confirm delete</p>
              )}
              {profile.id !== activeProfileId && (
                <button
                  onClick={() => setActiveProfile(profile.id)}
                  className="mt-3 w-full text-center text-sm text-violet-500 font-medium py-1.5 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-900/20"
                >
                  Set as Active
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {profiles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-1">No Profiles Yet</h3>
            <p className="text-sm text-slate-500 mb-6">Create your first dietary profile to start scanning</p>
          </div>
        )}

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          onClick={() => openEditor()}
          className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20"
        >
          <Plus size={20} />
          Add New Profile
        </motion.button>
      </div>
    </div>
  );
}
