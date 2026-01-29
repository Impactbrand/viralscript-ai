import { createClient } from '@supabase/supabase-js';
import { GeneratedScript, SavedScript } from '../types';

// Ensure we have values to prevent crash on initialization
// The user must provide these in their environment configuration for functionality to work
const supabaseUrl = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Service
export const saveScriptToHistory = async (userId: string, script: GeneratedScript) => {
  // If we are using placeholders, do not attempt to save
  if (!process.env.SUPABASE_URL) {
     console.warn("Supabase URL missing, skipping save operation.");
     return null;
  }
  
  const { data, error } = await supabase
    .from('generated_scripts')
    .insert([
      {
        user_id: userId,
        topic: script.meta.topic,
        full_json: script,
      },
    ])
    .select();

  if (error) {
    console.error('Error saving script:', error);
    throw error;
  }
  return data?.[0];
};

export const fetchScriptHistory = async (userId: string): Promise<SavedScript[]> => {
  // If we are using placeholders, return empty list
  if (!process.env.SUPABASE_URL) return [];

  const { data, error } = await supabase
    .from('generated_scripts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching history:', error);
    throw error;
  }
  return data as SavedScript[];
};