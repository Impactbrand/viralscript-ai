import React, { useState } from 'react';
import { GeneratedScript } from '../types';
import { Copy, ImageIcon, FileText, Share2, Youtube, Music, ArrowRight, Scissors, Folder, Sliders, Layers, User } from 'lucide-react';

interface ScriptViewProps {
  data: GeneratedScript;
  onReset: () => void;
}

export const ScriptView: React.FC<ScriptViewProps> = ({ data, onReset }) => {
  const [activeTab, setActiveTab] = useState<'script' | 'visuals' | 'plan' | 'production'>('script');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in duration-500">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6 p-6 bg-slate-900/40 rounded-3xl border border-slate-800/60 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <h1 className="text-3xl font-extrabold text-white tracking-tight">{data.meta.topic}</h1>
          </div>
          <div className="flex gap-2 text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20 uppercase tracking-wide">{data.meta.tone}</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">{data.meta.video_length}</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 capitalize">{data.meta.niche_preset_id.replace(/_/g, ' ')}</span>
          </div>
        </div>
        <button onClick={onReset} className="px-4 py-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold border-b border-transparent hover:border-slate-500">Create Another</button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800/60 mb-8 overflow-x-auto gap-1">
        {[
          { id: 'script', icon: FileText, label: 'Full Script' },
          { id: 'visuals', icon: ImageIcon, label: 'Image Prompts' },
          { id: 'plan', icon: Share2, label: 'Expansion Plan' },
          { id: 'production', icon: Scissors, label: 'Edit Guide' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-4 font-bold text-sm transition-all relative whitespace-nowrap rounded-t-lg ${
              activeTab === tab.id 
                ? 'text-white bg-slate-800/30 border-b-2 border-violet-500' 
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900/20'
            }`}
          >
            <span className="flex items-center gap-2"><tab.icon className="w-4 h-4" /> {tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[60vh]">
        
        {/* SCRIPT TAB */}
        {activeTab === 'script' && (
          <div className="space-y-8">
            {/* Hook Section */}
            <div className="bg-gradient-to-r from-violet-950/40 to-slate-900/80 border border-violet-500/20 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-32 bg-violet-500/10 blur-[100px] rounded-full pointer-events-none"></div>
              <div className="flex justify-between items-center mb-6 relative z-10">
                 <h3 className="text-violet-300 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse"></span>
                    The Hook (0-5s)
                 </h3>
                 <button onClick={() => copyToClipboard(data.hook.lines.join(' '))} className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg"><Copy className="w-4 h-4"/></button>
              </div>
              <div className="space-y-4 relative z-10">
                {data.hook.lines.map((line, i) => (
                  <p key={i} className="text-2xl md:text-3xl text-white font-semibold leading-relaxed tracking-tight">"{line}"</p>
                ))}
              </div>
            </div>

            {/* Chapters */}
            <div className="space-y-6">
              {data.chapters.map((chapter) => (
                <div key={chapter.chapter_index} className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:border-slate-700 transition-all hover:bg-slate-900/60 group">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-xs text-slate-500 uppercase font-black tracking-widest">Chapter {chapter.chapter_index}</span>
                      <h3 className="text-xl font-bold text-white mt-1">{chapter.chapter_title}</h3>
                    </div>
                    <div className="flex gap-2">
                      <div className="bg-slate-950 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 border border-slate-800">
                        {chapter.scene_visual.mood}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-10">
                    {/* Audio Column */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400 text-xs uppercase font-bold tracking-wider border-b border-slate-800 pb-2">
                        <Youtube className="w-3 h-3" /> Audio / Narration
                      </div>
                      <div className="space-y-3 text-slate-200 leading-relaxed font-medium text-lg">
                        {chapter.narration.map((line, idx) => (
                          <p key={idx}>{line}</p>
                        ))}
                      </div>
                       {chapter.open_loop && (
                        <div className="mt-6 p-4 bg-violet-500/5 border border-violet-500/20 rounded-xl text-violet-300 text-sm font-medium flex items-start gap-3">
                           <span className="text-violet-500 text-lg">↺</span>
                           <div>
                              <span className="text-xs uppercase opacity-70 block mb-1">Open Loop</span>
                              {chapter.open_loop}
                           </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Visual Column */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400 text-xs uppercase font-bold tracking-wider border-b border-slate-800 pb-2">
                        <ImageIcon className="w-3 h-3" /> Visual Direction
                      </div>
                      <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/60 text-sm text-slate-400 space-y-3 group-hover:border-slate-700 transition-colors">
                         <p><span className="text-slate-500 font-bold uppercase text-xs w-12 inline-block">Action</span> <span className="text-slate-200">{chapter.scene_visual.action}</span></p>
                         <p><span className="text-slate-500 font-bold uppercase text-xs w-12 inline-block">Env</span> {chapter.scene_visual.environment}</p>
                         <p><span className="text-slate-500 font-bold uppercase text-xs w-12 inline-block">Cam</span> {chapter.scene_visual.camera}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl text-center">
              <span className="text-xs text-slate-500 uppercase font-black tracking-widest">Final Call To Action</span>
              <p className="text-2xl font-bold text-white mt-4">"{data.final_cta.line}"</p>
            </div>
          </div>
        )}

        {/* VISUALS TAB */}
        {activeTab === 'visuals' && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Global Style */}
              <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800">
                <h3 className="text-white font-bold text-lg mb-2">Global Style</h3>
                <p className="text-slate-400 text-sm mb-6 max-w-2xl">{data.global_image_style_prompt.description}</p>
                <div className="bg-black/40 p-5 rounded-xl border border-slate-800 font-mono text-sm text-violet-200 break-words relative group">
                  {data.global_image_style_prompt.prompt}
                  <button 
                    onClick={() => copyToClipboard(data.global_image_style_prompt.prompt)}
                    className="absolute top-3 right-3 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity text-white"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Character Profiles */}
              {data.character_profiles && data.character_profiles.length > 0 && (
                <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800">
                  <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-violet-400" /> Cast & Consistency
                  </h3>
                  <div className="space-y-4">
                    {data.character_profiles.map((char, i) => (
                      <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800/50">
                        <div className="text-xs text-slate-500 font-bold uppercase mb-1">{char.character_id}</div>
                        <div className="text-sm text-slate-300 leading-snug">{char.visual_personality}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {data.chapters.map((chapter) => (
                <div key={chapter.chapter_index} className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-black text-slate-500 tracking-widest">CHAPTER {chapter.chapter_index}</span>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800 uppercase tracking-wide">{chapter.image_prompts.adapter_id}</span>
                  </div>
                  
                  <div className="bg-black/40 p-4 rounded-xl border border-slate-800/50 min-h-[160px] relative group hover:bg-black/60 transition-colors">
                    <p className="text-slate-300 text-sm font-mono leading-relaxed">
                      {chapter.image_prompts.adapter_payload.sdxl?.positive_prompt || 
                       chapter.image_prompts.adapter_payload.flux?.single_prompt || 
                       chapter.image_prompts.adapter_payload.dalle?.single_prompt}
                    </p>
                    {chapter.image_prompts.adapter_payload.sdxl?.negative_prompt && (
                       <p className="mt-4 text-red-300/60 text-xs border-t border-red-900/10 pt-3 font-mono">
                         <span className="font-bold text-red-400/80">--no</span> {chapter.image_prompts.adapter_payload.sdxl.negative_prompt}
                       </p>
                    )}
                     <button 
                      onClick={() => copyToClipboard(
                        chapter.image_prompts.adapter_payload.sdxl?.positive_prompt || 
                        chapter.image_prompts.adapter_payload.flux?.single_prompt || 
                        chapter.image_prompts.adapter_payload.dalle?.single_prompt || ""
                      )}
                      className="absolute top-3 right-3 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <Copy className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PLAN TAB */}
        {activeTab === 'plan' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
               <h3 className="text-xl font-bold text-white flex items-center gap-3">
                 <div className="p-2 bg-red-500/10 rounded-lg"><Youtube className="w-5 h-5 text-red-500" /></div>
                 Shorts Version
               </h3>
               <div className="space-y-4">
                 {data.shorts_to_long.shorts_version.beats.map((beat) => (
                    <div key={beat.beat_index} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-slate-800 to-transparent opacity-50"></div>
                      <div className="flex justify-between text-xs text-slate-500 mb-3 font-bold uppercase tracking-wider">
                        <span>Beat {beat.beat_index}</span>
                        <span className="text-slate-400">SFX: {beat.sfx}</span>
                      </div>
                      <p className="text-white text-base mb-3 font-semibold leading-relaxed">"{beat.narration_lines[0]}"</p>
                      <p className="text-slate-400 text-xs font-medium bg-slate-950 inline-block px-2 py-1 rounded">Vis: {beat.visual}</p>
                    </div>
                 ))}
               </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                 <div className="p-2 bg-emerald-500/10 rounded-lg"><Share2 className="w-5 h-5 text-emerald-500" /></div>
                 Long Form Strategy
               </h3>
               <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex justify-between text-sm items-center border-b border-slate-800 pb-3">
                    <span className="text-slate-400 font-medium">Target Length</span>
                    <span className="text-white font-bold bg-slate-800 px-2 py-1 rounded">{data.shorts_to_long.long_form_expansion_plan.target_minutes}</span>
                  </div>
                  <div className="flex justify-between text-sm items-center">
                    <span className="text-slate-400 font-medium">Expanded Chapters</span>
                    <span className="text-white font-bold bg-slate-800 px-2 py-1 rounded">{data.shorts_to_long.long_form_expansion_plan.chapter_count}</span>
                  </div>
               </div>

               <div className="space-y-4 relative">
                 <div className="absolute left-[23px] top-6 bottom-6 w-0.5 bg-slate-800"></div>
                 {data.shorts_to_long.long_form_expansion_plan.chapter_map.map((chapter, i) => (
                   <div key={i} className="relative pl-12 group">
                     <div className="absolute left-[15px] top-6 w-4 h-4 rounded-full bg-slate-800 border-4 border-slate-950 group-hover:bg-violet-500 transition-colors"></div>
                     <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                        <h4 className="text-white font-bold text-sm mb-3">{chapter.expanded_chapter_title}</h4>
                        <div className="space-y-2">
                          {chapter.new_details_to_add.map((detail, d) => (
                            <p key={d} className="flex gap-3 text-xs text-slate-400">
                              <span className="text-violet-500 font-bold">+</span> {detail}
                            </p>
                          ))}
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-800 text-xs font-bold text-amber-500/90 flex items-center gap-2">
                           <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                           Retention: {chapter.retention_device}
                        </div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        )}

        {/* PRODUCTION GUIDE TAB */}
        {activeTab === 'production' && data.production_guide && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
            
            {/* Header / Intro */}
            <div className="bg-gradient-to-r from-slate-900 to-black p-10 rounded-3xl border border-slate-800 relative overflow-hidden group">
               <div className="relative z-10">
                 <h2 className="text-2xl font-bold text-white mb-3">Expert Video Edit Direction</h2>
                 <p className="text-slate-400 max-w-2xl leading-relaxed">This guide provides the exact specifications to assemble your generated assets into a high-retention video using any editing software (Premiere, CapCut, DaVinci).</p>
               </div>
               <Scissors className="absolute right-[-40px] bottom-[-40px] w-64 h-64 text-slate-800/10 group-hover:text-slate-800/20 transition-colors rotate-12" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
               {/* File Organization */}
               <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 hover:bg-slate-900/60 transition-colors">
                  <h3 className="flex items-center gap-3 text-violet-400 font-bold mb-6 text-lg">
                     <div className="p-2 bg-violet-500/10 rounded-lg"><Folder className="w-5 h-5" /></div>
                     1. Asset Organization
                  </h3>
                  <div className="space-y-3">
                     <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-4">Create these folders</p>
                     {data.production_guide.file_organization.map((folder, i) => (
                        <div key={i} className="flex items-center gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800/50">
                           <Folder className="w-5 h-5 text-slate-600" />
                           <span className="text-slate-300 font-mono text-sm tracking-tight">{folder}</span>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Audio Engineering */}
               <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 hover:bg-slate-900/60 transition-colors">
                  <h3 className="flex items-center gap-3 text-fuchsia-400 font-bold mb-6 text-lg">
                     <div className="p-2 bg-fuchsia-500/10 rounded-lg"><Sliders className="w-5 h-5" /></div>
                     2. Audio Mastering
                  </h3>
                  <div className="space-y-6">
                     <div className="grid grid-cols-3 gap-3">
                        {['Voice', 'SFX', 'Music'].map((type, idx) => (
                           <div key={type} className="bg-slate-950 p-4 rounded-xl text-center border border-slate-800">
                              <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">{type}</div>
                              <div className="text-lg font-mono text-white font-bold">
                                 {idx === 0 ? data.production_guide.audio_mastering.voice_level : 
                                  idx === 1 ? data.production_guide.audio_mastering.sfx_level : 
                                  data.production_guide.audio_mastering.music_level}
                              </div>
                           </div>
                        ))}
                     </div>
                     <div className="text-sm text-slate-400 bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 leading-relaxed">
                        <span className="text-fuchsia-400 font-bold mr-2 text-xs uppercase">EQ Advice</span>
                        {data.production_guide.audio_mastering.eq_advice}
                     </div>
                  </div>
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Visual Style */}
               <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 hover:bg-slate-900/60 transition-colors">
                  <h3 className="flex items-center gap-3 text-cyan-400 font-bold mb-6 text-lg">
                     <div className="p-2 bg-cyan-500/10 rounded-lg"><ImageIcon className="w-5 h-5" /></div>
                     3. Visual Style & FX
                  </h3>
                  <div className="space-y-6">
                     <div>
                        <span className="text-xs text-slate-500 uppercase font-black tracking-widest block mb-2">Target Pacing</span>
                        <p className="text-white text-3xl font-bold tracking-tight">{data.production_guide.visual_editing_style.pacing_bpm}</p>
                     </div>
                     <div>
                        <span className="text-xs text-slate-500 uppercase font-black tracking-widest block mb-2">Color Grade</span>
                        <p className="text-slate-300 text-sm leading-relaxed">{data.production_guide.visual_editing_style.color_grading}</p>
                     </div>
                     <div className="flex flex-wrap gap-2">
                        {data.production_guide.visual_editing_style.effects_overlays.map((effect, i) => (
                           <span key={i} className="px-3 py-1.5 bg-cyan-950/50 text-cyan-300 rounded-lg border border-cyan-900/50 text-xs font-semibold">
                              {effect}
                           </span>
                        ))}
                     </div>
                  </div>
               </div>

                {/* Timeline Structure */}
               <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 hover:bg-slate-900/60 transition-colors">
                  <h3 className="flex items-center gap-3 text-emerald-400 font-bold mb-6 text-lg">
                     <div className="p-2 bg-emerald-500/10 rounded-lg"><Layers className="w-5 h-5" /></div>
                     4. Timeline Assembly
                  </h3>
                  <div className="space-y-3 relative">
                      <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-800"></div>
                      {[...data.production_guide.timeline_structure].reverse().map((track, i) => (
                         <div key={i} className="flex items-center gap-4 relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-700 shadow-sm">
                               V{data.production_guide.timeline_structure.length - i}
                            </div>
                            <div className="flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm text-slate-300 font-medium">
                               {track}
                            </div>
                         </div>
                      ))}
                  </div>
               </div>
            </div>
          </div>
        )}

      </div>
      
      {/* Footer Info */}
      <div className="mt-16 pt-8 border-t border-slate-900 grid grid-cols-2 gap-4 text-xs text-slate-600 font-medium">
         <div className="flex items-center gap-2">
            <Music className="w-4 h-4" />
            <span>Music Mood: {data.sound_design.background_music_mood}</span>
         </div>
         <div className="text-right">
            <span>Powered by ViralScript AI Engine v2.0</span>
         </div>
      </div>
    </div>
  );
};