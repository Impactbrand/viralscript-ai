import React from 'react';
import { Sparkles, Zap, Brain, LayoutTemplate, Layers, ArrowRight, Video, FileText, Palette } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden relative selection:bg-violet-500/30">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-violet-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20 ring-1 ring-white/10">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">ViralScript AI</span>
        </div>
        <div className="flex gap-4">
           <button onClick={onGetStarted} className="px-5 py-2.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors">
             Sign In
           </button>
           <button 
             onClick={onGetStarted}
             className="px-6 py-2.5 bg-white text-slate-950 text-sm font-bold rounded-xl hover:bg-slate-200 transition-colors shadow-lg shadow-white/5"
            >
             Get Started
           </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold uppercase tracking-widest animate-fade-in-up">
            <Zap className="w-3 h-3" />
            <span>The AI Engine for Faceless Creators</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] animate-fade-in-up delay-100">
            Create Viral Faceless <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white">
              Videos in Seconds.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            Stop writing scripts from scratch. Generate high-retention stories, precise image prompts, and editing plans tailored for YouTube Shorts & Long Form.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up delay-300">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-violet-500/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              Start Generating Free <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white rounded-2xl font-bold text-lg border border-slate-700 transition-all flex items-center justify-center gap-2">
              <Video className="w-5 h-5 text-slate-400" /> Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 px-6 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Brain className="w-6 h-6 text-violet-400" />}
              title="Psychology-Driven Scripts"
              description="Our engine understands retention. Hooks, open loops, and cliffhangers are built-in automatically."
              delay="delay-100"
            />
            <FeatureCard 
              icon={<Palette className="w-6 h-6 text-fuchsia-400" />}
              title="Hyper-Real Image Prompts"
              description="Get scene-by-scene prompts optimized for Midjourney v6, SDXL, and DALL-E 3."
              delay="delay-200"
            />
            <FeatureCard 
              icon={<LayoutTemplate className="w-6 h-6 text-cyan-400" />}
              title="Full Production Guides"
              description="Don't just get text. Get audio mixing levels, editing pacing, and B-roll instructions."
              delay="delay-300"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 px-6 pb-32 border-t border-slate-900 bg-slate-950/30">
        <div className="max-w-6xl mx-auto pt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">How It Works</h2>
            <p className="text-slate-400">From idea to production-ready assets in 3 steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
             {/* Connector Line */}
             <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-slate-800 via-violet-900/50 to-slate-800 z-0"></div>

             <Step 
               number="01" 
               title="Define Concept" 
               desc="Choose your niche (True Crime, History, Motivation) and tone." 
             />
             <Step 
               number="02" 
               title="AI Generation" 
               desc="Our engine crafts the perfect script and detailed visual direction." 
             />
             <Step 
               number="03" 
               title="Produce & Post" 
               desc="Use the generated guide to edit faster and go viral." 
             />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-900 py-12 px-6 bg-[#020617]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
            <div className="w-6 h-6 bg-slate-800 rounded-lg flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-slate-400" />
            </div>
            <span className="text-sm font-bold text-slate-400">ViralScript AI</span>
          </div>
          <div className="text-xs text-slate-600">
            &copy; 2024 ViralScript AI. Built for creators.
          </div>
        </div>
      </footer>

    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }: { icon: any, title: string, description: string, delay: string }) => (
  <div className={`bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:bg-slate-900/60 hover:border-violet-500/30 transition-all hover:-translate-y-1 group animate-fade-in-up ${delay}`}>
    <div className="w-12 h-12 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
  </div>
);

const Step = ({ number, title, desc }: { number: string, title: string, desc: string }) => (
  <div className="relative z-10 flex flex-col items-center text-center space-y-4">
    <div className="w-16 h-16 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center text-xl font-black text-slate-700 shadow-xl ring-4 ring-[#020617]">
      {number}
    </div>
    <h3 className="text-xl font-bold text-white">{title}</h3>
    <p className="text-slate-400 text-sm max-w-xs">{desc}</p>
  </div>
);