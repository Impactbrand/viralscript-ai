# ViralScript AI ⚡️

**The AI Engine for Faceless Content Creators.**

ViralScript AI is a specialized web application designed to automate the pre-production process for "Faceless" YouTube channels (True Crime, History, Motivation, etc.). It generates high-retention scripts, cinematic image prompts, and detailed audio/editing guides using Google's Gemini 2.5/3 models.

---

## 🚀 Features

### Core Generation Engine
- **Psychology-Driven Scripts:** Generates scripts optimized for retention (Hooks, Open Loops, Pattern Interrupts).
- **Multi-Platform Support:** tailored logic for YouTube Shorts (<60s) and Long Form (8-12m).
- **Niche Presets:** Pre-configured tones and structures for True Crime, Money/Psychology, Horror, and History.

### Visual & Production Tools
- **AI Image Prompts:** Automatically generates scene-by-scene prompts for Midjourney, SDXL, or DALL-E 3.
- **Character Consistency:** Upload a reference image to analyze and maintain character visual identity across the script.
- **Production Guides:** Outputs specific audio mastering levels (dB), pacing (BPM), and timeline structures.

### Application Features
- **Authentication:** Email/Password login via Supabase.
- **History System:** Auto-saves generated scripts to a database; accessible via a slide-out drawer.
- **Repurposing:** Automatically generates a "Shorts to Long-form" expansion plan.

---

## 🛠 Tech Stack

- **Frontend:** React 19 (TypeScript), Vite.
- **Styling:** Tailwind CSS (Dark Mode/Slate Theme).
- **AI Model:** Google Gemini API (`gemini-3-flash`, `gemini-2.5-flash-image`).
- **Backend/Auth:** Supabase (PostgreSQL, Auth, Row Level Security).
- **Icons:** Lucide React.

---

## 📦 Setup & Installation

### 1. Environment Variables
Create a `.env` file in the root directory:

```env
# Google Gemini API Key
API_KEY=your_google_ai_studio_key

# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. Supabase Database Setup
Run the following SQL in your Supabase SQL Editor to set up the database and permissions:

```sql
-- 1. Create the table
create table generated_scripts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  topic text not null,
  full_json jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security (RLS)
alter table generated_scripts enable row level security;

-- 3. Create Security Policies
create policy "Users can see their own scripts" 
on generated_scripts for select 
using (auth.uid() = user_id);

create policy "Users can insert their own scripts" 
on generated_scripts for insert 
with check (auth.uid() = user_id);
```

### 3. Run Locally
*(Note: Since this project uses ES Modules via CDN in the HTML for the prototype, standard `npm install` steps might vary depending on if you switch to a build step. The current setup is designed to run directly in a browser-based environment or simple server).*

---

## ✅ What Has Been Done (Current Status)

### frontend Architecture
- [x] **Routing Logic:** Seamless switching between Landing Page and App Dashboard based on Auth state.
- [x] **Context Management:** `AuthContext` handles session persistence.
- [x] **Responsive Design:** Mobile-friendly layouts for the Input Form and Script View.

### AI Integration
- [x] **Structured Output:** Successfully forces Gemini to output strict JSON schemas.
- [x] **Vision Analysis:** Implemented `gemini-2.5-flash-image` to analyze uploaded character reference images.
- [x] **Prompt Engineering:** System prompts are tuned for "Viral" structures (hooks, loops).

### Persistence
- [x] **Auto-Save:** Scripts are saved to Supabase immediately upon generation.
- [x] **History Drawer:** Users can retrieve past scripts.

---

## 🚧 Roadmap to Production

To take this application from a functional prototype to a production-ready SaaS, the following steps are required:

### 1. Security & Architecture (CRITICAL)
- **Proxy AI Calls:** Currently, the `API_KEY` is used client-side. In production, this keys will be exposed to users.
  - *Action:* Move `generateScript` and `analyzeCharacterImage` logic to a Backend API (Node.js/Express) or Supabase Edge Functions.
- **Input Validation:** Add Zod or similar library to validate user inputs before sending them to the AI to save tokens/cost.

### 2. Monetization
- **Credit System:** Integrate a payment provider (Stripe/LemonSqueezy).
  - *Action:* Add a `credits` column to the Supabase `users` table. Deduct 1 credit per generation.
- **Tiered Access:** Restrict "Series Mode" or "Vision Analysis" to premium plans.

### 3. User Experience Improvements
- **Export Options:** Add buttons to export scripts as PDF, Markdown, or directly to Google Docs.
- **Copy-Paste Formatting:** Improve the "Copy" function to format the text for readability when pasted into editors like Google Docs or Notion.
- **Loading States:** Add finer-grained loading states (e.g., "Drafting Hook...", "Designing Characters...").

### 4. Code Quality
- **Error Boundaries:** Wrap React components in Error Boundaries to prevent white-screen crashes.
- **Type Safety:** Ensure the JSON parsing from the AI handles "malformed JSON" gracefully (AI sometimes hallucinates format).

### 5. SEO & Marketing
- **SEO Metadata:** Add Open Graph tags and meta descriptions to `index.html`.
- **Legal:** Add Privacy Policy and Terms of Service pages (required for Google/Supabase auth compliance).

---

## 🎨 Design System

**Colors:**
- Background: `Slate-950` (#020617)
- Primary: `Violet-600`
- Accents: `Fuchsia-400`, `Cyan-400`

**Typography:**
- Font Family: 'Manrope', sans-serif.

---

## 📄 License
[Your License Here]
