export interface CastMember {
  id: string;
  name: string;
  visual_description: string;
}

export interface ScriptInputs {
  topic: string;
  target_audience: string;
  platform: 'youtube_shorts' | 'youtube_long_form';
  video_length: 'short' | '3-5 minutes' | '8-12 minutes';
  tone: 'calm' | 'mysterious' | 'dark' | 'motivational' | 'storytelling' | 'humorous' | 'educational' | 'inspirational' | 'sarcastic';
  niche_preset_id: string;
  visual_model: 'sdxl' | 'flux' | 'dalle';
  character_consistency: 'low' | 'medium' | 'high';
  cast_members: CastMember[];
  series_enabled: boolean;
  series_title?: string;
  episode_number?: number;
  total_episodes?: number;
  recap_style?: 'none' | 'micro_recap' | 'recap_paragraph';
}

export interface NichePreset {
  id: string;
  name: string;
  description: string;
  icon: string;
}

// Output Schema Types
export interface SceneVisual {
  style: string;
  camera: string;
  environment: string;
  action: string;
  mood: string;
}

export interface ImagePromptPayload {
  positive_prompt?: string;
  negative_prompt?: string;
  single_prompt?: string;
  guidance_hint?: string;
  style_hint?: string;
}

export interface ImagePrompts {
  global_prompt_used: boolean;
  adapter_id: string;
  adapter_payload: {
    sdxl?: ImagePromptPayload;
    flux?: ImagePromptPayload;
    dalle?: ImagePromptPayload;
  };
}

export interface Chapter {
  chapter_index: number;
  chapter_title: string;
  narration: string[];
  open_loop: string;
  scene_visual: SceneVisual;
  image_prompts: ImagePrompts;
}

export interface CharacterProfile {
  character_id: string;
  age_range: string;
  clothing: string;
  body_type: string;
  visual_personality: string;
}

export interface ShortsToLongBeat {
  beat_index: number;
  narration_lines: string[];
  visual: string;
  sfx: string;
}

export interface LongFormMap {
  from_shorts_beat_index: number;
  expanded_chapter_title: string;
  new_details_to_add: string[];
  retention_device: string;
}

export interface ProductionGuide {
  file_organization: string[];
  audio_mastering: {
    music_level: string;
    sfx_level: string;
    voice_level: string;
    eq_advice: string;
  };
  visual_editing_style: {
    pacing_bpm: string;
    transition_types: string[];
    effects_overlays: string[];
    color_grading: string;
  };
  timeline_structure: string[];
}

export interface GeneratedScript {
  meta: {
    topic: string;
    niche_preset_id: string;
    platform: string;
    video_length: string;
    tone: string;
  };
  hook: {
    lines: string[];
    rules: string[];
  };
  chapters: Chapter[];
  character_profiles: CharacterProfile[];
  global_image_style_prompt: {
    description: string;
    prompt: string;
  };
  sound_design: {
    background_music_mood: string;
    sound_effect_moments: string[];
  };
  final_cta: {
    line: string;
  };
  shorts_to_long: {
    shorts_version: {
      hook: { lines: string[] };
      beats: ShortsToLongBeat[];
      final_cta: { line: string };
    };
    long_form_expansion_plan: {
      target_minutes: string;
      chapter_count: number;
      chapter_map: LongFormMap[];
      retention_markers: string[];
      final_payoff: string;
    };
  };
  production_guide: ProductionGuide;
}

export interface SavedScript {
  id: string;
  user_id: string;
  topic: string;
  full_json: GeneratedScript;
  created_at: string;
}