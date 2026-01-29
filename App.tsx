import React, { useState, useEffect } from 'react';
import { ScriptInputs, GeneratedScript, SavedScript } from './types';
import { InputForm } from './components/InputForm';
import { ScriptView } from './components/ScriptView';
import { generateScript } from './services/geminiService';
import { saveScriptToHistory } from './services/supabase';
import { useAuth } from './contexts/AuthContext';
import { AuthModal } from './components/AuthModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { LandingPage } from './components/LandingPage';
import { Sparkles, History, LogOut } from 'lucide-react';

// Initial state for inputs
const INITIAL_INPUTS: ScriptInputs = {
  topic: '',
  target_audience: '',
  platform: 'youtube_shorts',
  video_length: 'short',
  tone: 'mysterious',
  niche_preset_id: 'true_crime_mystery',
  visual_model: 'sdxl',
  character_consistency: 'medium',
  cast_members: [],
  series_enabled: false,
  series_title: '',
  episode_number: 1,
  total_episodes: 10,
  recap_style: 'none'
};

const App: React.FC = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const [inputs, setInputs] = useState<ScriptInputs>(INITIAL_INPUTS);
  const [generatedScript, setGeneratedScript] = useState<GeneratedScript | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  
  // New state to manage explicit Auth Modal trigger from Landing Page
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateScript(inputs);
      setGeneratedScript(result);
      
      // Auto-save to Supabase if logged in
      if (user) {
        try {
          await saveScriptToHistory(user.id, result);
        } catch (saveErr) {
          console.error("Failed to auto-save script", saveErr);
        }
      }

    } catch (err: any) {
      setError(err.message || "Something went wrong. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setGeneratedScript(null);
    setInputs(INITIAL_INPUTS);
  };

  const handleSelectHistory = (script: SavedScript) => {
    setGeneratedScript(script.full_json);
    setShowHistory(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-violet-600 rounded-xl"></div>
          <div className="text-slate-500 font-medium">Loading Engine...</div>
        </div>
      </div>
    );
  }

  // If not logged in, show Landing Page.
  // The Landing Page controls the "showAuthModal" state.
  if (!user) {
    return (
      <>
        <LandingPage onGetStarted={() => setShowAuthModal(true)} />
        {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
      </>
    );
  }

  // If logged in, show the Main Application
  return (
    <div className="min-h-screen pb-20 selection:bg-violet-500/30 selection:text-violet-200">
      
      <HistoryDrawer 
        isOpen={showHistory} 
        onClose={() => setShowHistory(false)} 
        onSelectScript={handleSelectHistory} 
      />

      {/* Background Ambience */}
      <div className="fixed inset-0 z-[-1] bg-[#020617] overflow-hidden pointer-events-none">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-900/20 rounded-full blur-[128px]"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-900/10 rounded-full blur-[128px]"></div>
         <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-slate-800/20 rounded-full blur-[160px]"></div>
      </div>

      <header className="py-8 px-6 border-b border-slate-800/50 backdrop-blur-xl sticky top-0 z-50 bg-[#020617]/80">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={handleReset}>
             <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20 ring-1 ring-white/10">
                <Sparkles className="w-5 h-5 text-white" />
             </div>
             <div>
                <h1 className="text-xl font-extrabold text-white tracking-tight">ViralScript AI</h1>
                <p className="text-xs text-slate-400 font-medium tracking-wide">Professional Content Engine</p>
             </div>
          </div>
          <div className="flex items-center gap-4">
             <button 
               onClick={() => setShowHistory(true)}
               className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2 text-sm font-semibold"
             >
               <History className="w-5 h-5" />
               <span className="hidden sm:inline">History</span>
             </button>
             <div className="h-6 w-[1px] bg-slate-800 mx-2 hidden sm:block"></div>
             <button 
               onClick={() => signOut()}
               className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
               title="Sign Out"
             >
               <LogOut className="w-5 h-5" />
             </button>
          </div>
        </div>
      </header>

      <main className="px-6 py-12">
        {error && (
          <div className="max-w-4xl mx-auto mb-8 bg-red-950/30 border border-red-900/50 text-red-200 p-4 rounded-xl flex items-center gap-3 backdrop-blur-sm">
             <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
             {error}
          </div>
        )}

        {!generatedScript ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-16 space-y-6">
               <h2 className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 tracking-tight leading-tight">
                 Build Your Faceless <br/> Empire with AI.
               </h2>
               <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed">
                 Generate high-retention scripts, precise Midjourney prompts, and edit plans in seconds.
               </p>
            </div>
            <InputForm 
              inputs={inputs} 
              setInputs={setInputs} 
              onSubmit={handleGenerate} 
              isGenerating={isGenerating} 
            />
          </div>
        ) : (
          <ScriptView data={generatedScript} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;