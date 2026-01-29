import React, { useState, useRef } from 'react';
import { ScriptInputs, CastMember } from '../types';
import { NICHE_PRESETS } from '../constants';
import { analyzeCharacterImage } from '../services/geminiService';
import { Video, Monitor, Layers, Film, Type, User, Plus, Trash2, Upload, Sparkles, Loader2 } from 'lucide-react';

interface InputFormProps {
  inputs: ScriptInputs;
  setInputs: React.Dispatch<React.SetStateAction<ScriptInputs>>;
  onSubmit: () => void;
  isGenerating: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ inputs, setInputs, onSubmit, isGenerating }) => {
  
  // Local state for adding a character
  const [newCharName, setNewCharName] = useState('');
  const [newCharDesc, setNewCharDesc] = useState('');
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof ScriptInputs, value: any) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const handleAddCharacter = () => {
    if (!newCharName || !newCharDesc) return;
    const newMember: CastMember = {
      id: Date.now().toString(),
      name: newCharName,
      visual_description: newCharDesc
    };
    setInputs(prev => ({ ...prev, cast_members: [...prev.cast_members, newMember] }));
    setNewCharName('');
    setNewCharDesc('');
  };

  const handleRemoveCharacter = (id: string) => {
    setInputs(prev => ({ ...prev, cast_members: prev.cast_members.filter(c => c.id !== id) }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzingImage(true);
    try {
      const description = await analyzeCharacterImage(file);
      setNewCharDesc(description);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze image.");
    } finally {
      setIsAnalyzingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 p-8 bg-slate-900/40 rounded-3xl border border-slate-800/60 backdrop-blur-md shadow-2xl shadow-black/20">
      
      {/* Core Concept */}
      <div className="space-y-5">
        <h2 className="text-lg font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-violet-500/10 rounded-lg">
            <Monitor className="w-5 h-5 text-violet-400" />
          </div>
          Core Concept
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Topic</label>
            <input
              type="text"
              value={inputs.topic}
              onChange={(e) => handleChange('topic', e.target.value)}
              placeholder="e.g., The Mystery of the Mary Celeste"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 outline-none transition-all placeholder-slate-600 font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Audience</label>
            <input
              type="text"
              value={inputs.target_audience}
              onChange={(e) => handleChange('target_audience', e.target.value)}
              placeholder="e.g., Gen Z Mystery Fans"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 outline-none transition-all placeholder-slate-600 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Niche Selection */}
      <div className="space-y-5">
        <h2 className="text-lg font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-violet-500/10 rounded-lg">
             <Layers className="w-5 h-5 text-violet-400" />
          </div>
          Select Niche
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {NICHE_PRESETS.map((niche) => (
            <button
              key={niche.id}
              onClick={() => handleChange('niche_preset_id', niche.id)}
              className={`p-4 rounded-2xl border text-left transition-all h-full flex flex-col gap-3 group ${
                inputs.niche_preset_id === niche.id
                  ? 'bg-violet-600 text-white border-violet-500 shadow-lg shadow-violet-900/20'
                  : 'bg-slate-950/50 border-slate-800 hover:border-slate-600 hover:bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <span className={`text-2xl transition-transform group-hover:scale-110 ${inputs.niche_preset_id !== niche.id && 'grayscale opacity-70'}`}>{niche.icon}</span>
              <span className="text-sm font-semibold">{niche.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Format & Style */}
      <div className="space-y-5">
        <h2 className="text-lg font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-violet-500/10 rounded-lg">
             <Film className="w-5 h-5 text-violet-400" />
          </div>
          Format & Style
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Platform</label>
            <div className="relative">
              <select
                value={inputs.platform}
                onChange={(e) => handleChange('platform', e.target.value)}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-violet-500/50 outline-none appearance-none font-medium cursor-pointer hover:bg-slate-900 transition-colors"
              >
                <option value="youtube_shorts">YouTube Shorts</option>
                <option value="youtube_long_form">Long Form</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Duration</label>
            <div className="relative">
              <select
                value={inputs.video_length}
                onChange={(e) => handleChange('video_length', e.target.value)}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-violet-500/50 outline-none appearance-none font-medium cursor-pointer hover:bg-slate-900 transition-colors"
              >
                <option value="short">Short (&#60; 60s)</option>
                <option value="3-5 minutes">3-5 Minutes</option>
                <option value="8-12 minutes">8-12 Minutes</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tone</label>
             <div className="relative">
              <select
                value={inputs.tone}
                onChange={(e) => handleChange('tone', e.target.value)}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-violet-500/50 outline-none appearance-none font-medium cursor-pointer hover:bg-slate-900 transition-colors"
              >
                <option value="mysterious">Mysterious</option>
                <option value="storytelling">Storytelling</option>
                <option value="motivational">Motivational</option>
                <option value="dark">Dark</option>
                <option value="calm">Calm</option>
                <option value="humorous">Humorous</option>
                <option value="educational">Educational</option>
                <option value="inspirational">Inspirational</option>
                <option value="sarcastic">Sarcastic</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Engine & Character Consistency */}
      <div className="space-y-5">
        <h2 className="text-lg font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-violet-500/10 rounded-lg">
            <Type className="w-5 h-5 text-violet-400" />
          </div>
          Visual Engine
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
             <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Image Model</label>
             <div className="grid grid-cols-3 gap-2 bg-slate-950/50 p-1 rounded-xl border border-slate-800">
                {['sdxl', 'flux', 'dalle'].map((model) => (
                  <button
                    key={model}
                    onClick={() => handleChange('visual_model', model)}
                    className={`py-2 px-3 text-xs font-bold rounded-lg transition-all uppercase ${
                      inputs.visual_model === model
                        ? 'bg-slate-800 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                    }`}
                  >
                    {model}
                  </button>
                ))}
             </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Consistency Level</label>
            <div className="grid grid-cols-3 gap-2 bg-slate-950/50 p-1 rounded-xl border border-slate-800">
              {['low', 'medium', 'high'].map((level) => (
                <button
                  key={level}
                  onClick={() => handleChange('character_consistency', level)}
                  className={`py-2 px-3 text-xs font-bold rounded-lg transition-all capitalize ${
                    inputs.character_consistency === level
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Character Ledger */}
        <div className="mt-8 border-t border-slate-800 pt-8">
          <div className="flex justify-between items-center mb-5">
             <label className="text-sm font-bold text-white flex items-center gap-2">
                <User className="w-4 h-4 text-violet-400" /> Cast & Characters
             </label>
             <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">Vision Analysis Enabled</span>
          </div>
          
          {/* Add Character Input */}
          <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-800/50 space-y-4 mb-4">
             <div className="flex gap-3">
               <input
                 type="text"
                 value={newCharName}
                 onChange={(e) => setNewCharName(e.target.value)}
                 placeholder="Character Name (e.g. The Detective)"
                 className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white focus:ring-1 focus:ring-violet-500 outline-none font-medium placeholder-slate-600"
               />
               <button 
                 onClick={() => fileInputRef.current?.click()}
                 disabled={isAnalyzingImage}
                 className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors disabled:opacity-50 hover:shadow-lg"
                 title="Upload an image to extract visual description"
               >
                 {isAnalyzingImage ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                 {isAnalyzingImage ? 'Analyzing...' : 'Upload Ref'}
               </button>
               <input 
                 type="file" 
                 ref={fileInputRef} 
                 className="hidden" 
                 accept="image/*"
                 onChange={handleImageUpload}
               />
             </div>
             <textarea
               value={newCharDesc}
               onChange={(e) => setNewCharDesc(e.target.value)}
               placeholder="Visual Appearance (e.g., 30yo man, messy beard, wearing a red hoodie, scar on left cheek)..."
               className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white focus:ring-1 focus:ring-violet-500 outline-none resize-none h-24 placeholder-slate-600 leading-relaxed"
             />
             <button
               onClick={handleAddCharacter}
               disabled={!newCharName || !newCharDesc}
               className="w-full py-3 bg-violet-500/10 border border-violet-500/20 text-violet-300 hover:bg-violet-500/20 rounded-xl text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
             >
               <Plus className="w-4 h-4" /> Add Character to Script
             </button>
          </div>

          {/* Character List */}
          {inputs.cast_members.length > 0 && (
             <div className="space-y-3">
                {inputs.cast_members.map((char) => (
                   <div key={char.id} className="group flex items-start justify-between bg-slate-900/50 border border-slate-800 p-4 rounded-xl hover:border-slate-700 transition-colors">
                      <div>
                         <div className="font-bold text-slate-200 text-sm">{char.name}</div>
                         <div className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{char.visual_description}</div>
                      </div>
                      <button 
                        onClick={() => handleRemoveCharacter(char.id)}
                        className="text-slate-600 hover:text-red-400 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                         <Trash2 className="w-4 h-4" />
                      </button>
                   </div>
                ))}
             </div>
          )}
        </div>

        <div className="pt-4">
           <label className="flex items-center gap-3 cursor-pointer group w-fit select-none">
              <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${inputs.series_enabled ? 'bg-violet-600' : 'bg-slate-800'}`} onClick={() => handleChange('series_enabled', !inputs.series_enabled)}>
                 <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${inputs.series_enabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
              <span className="text-slate-300 font-semibold text-sm group-hover:text-white transition-colors">Enable Series Mode</span>
           </label>
        </div>
      </div>

       {/* Series Details */}
       {inputs.series_enabled && (
        <div className="p-6 bg-slate-950/30 rounded-2xl border border-slate-800 space-y-5 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
             <User className="w-4 h-4" /> Series Configuration
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-xs font-medium text-slate-500">Series Title</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white focus:border-violet-500 outline-none" 
                  placeholder="The Silent Files"
                  value={inputs.series_title}
                  onChange={(e) => handleChange('series_title', e.target.value)}
                />
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-500">Episode #</label>
                    <input 
                      type="number" 
                      min="1" max="10"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white focus:border-violet-500 outline-none" 
                      value={inputs.episode_number}
                      onChange={(e) => handleChange('episode_number', parseInt(e.target.value))}
                    />
                </div>
                 <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-500">Recap Style</label>
                    <select 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white focus:border-violet-500 outline-none"
                      value={inputs.recap_style}
                      onChange={(e) => handleChange('recap_style', e.target.value)}
                    >
                       <option value="none">None</option>
                       <option value="micro_recap">Micro (1 sentence)</option>
                       <option value="recap_paragraph">Full Paragraph</option>
                    </select>
                </div>
             </div>
          </div>
        </div>
       )}

      <button
        onClick={onSubmit}
        disabled={isGenerating || !inputs.topic}
        className={`w-full py-5 rounded-2xl font-bold text-lg shadow-2xl transition-all relative overflow-hidden group ${
          isGenerating || !inputs.topic
            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
            : 'bg-violet-600 text-white hover:bg-violet-500 hover:shadow-violet-500/25 hover:-translate-y-0.5'
        }`}
      >
        <div className="relative z-10 flex items-center justify-center gap-2">
           {isGenerating ? (
             <>
                <Loader2 className="w-5 h-5 animate-spin text-white/80" />
                <span>Generating Script...</span>
             </>
           ) : (
             <>
                <span>Generate Script</span>
                <Sparkles className="w-5 h-5 text-violet-200 group-hover:text-white transition-colors" />
             </>
           )}
        </div>
      </button>
    </div>
  );
};