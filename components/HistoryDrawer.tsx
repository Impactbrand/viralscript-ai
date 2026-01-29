import React, { useEffect, useState } from 'react';
import { SavedScript } from '../types';
import { fetchScriptHistory } from '../services/supabase';
import { useAuth } from '../contexts/AuthContext';
import { X, Clock, ChevronRight, Loader2, Database } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScript: (script: SavedScript) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ isOpen, onClose, onSelectScript }) => {
  const { user } = useAuth();
  const [history, setHistory] = useState<SavedScript[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && user) {
      loadHistory();
    }
  }, [isOpen, user]);

  const loadHistory = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await fetchScriptHistory(user.id);
      setHistory(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]" 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-[#020617] border-l border-slate-800 z-[80] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-violet-400" />
            Script History
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-10 text-slate-500">
              <p>No saved scripts found.</p>
              <p className="text-sm mt-2">Generate your first script to save it.</p>
            </div>
          ) : (
            history.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectScript(item)}
                className="w-full text-left bg-slate-900/50 border border-slate-800 rounded-xl p-4 hover:border-violet-500/50 hover:bg-slate-900 transition-all group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-200 line-clamp-1 group-hover:text-violet-300 transition-colors">
                    {item.topic}
                  </h3>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-violet-400" />
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                  <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 uppercase tracking-wide">
                    {item.full_json.meta.niche_preset_id.replace(/_/g, ' ')}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  );
};