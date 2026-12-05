# ScamBreak

AI-powered scam intervention system for detecting psychological manipulation and helping people take safe next steps.

## Tech Stack

- **Frontend:** React + Vite (JavaScript)
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Backend:** Node.js serverless functions (`api/`, Vercel-compatible)
- **AI Integration:** Gemini API (`@google/genai`)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` (never commit `.env`):
   ```bash
   cp .env.example .env
   ```
   Add your `GEMINI_API_KEY` inside `.env`.

3. **Run the Vite development server (frontend):**
   ```bash
   npm run dev
   ```

4. **Run with Vercel CLI (frontend + `/api` serverless functions locally):**
   ```bash
   npx vercel dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```
