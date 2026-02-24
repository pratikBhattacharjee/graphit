# GraphIt

A web application that converts natural-language prompts into presentation-ready charts using AI.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Chart.js** & react-chartjs-2
- **OpenAI API**
- **Zod** for schema validation

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   Then add your OpenAI API key to `.env.local`

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)**

## Project Structure

```
src/
├── app/              # Next.js App Router (pages & API routes)
├── components/       # React components (UI & feature components)
├── lib/             # Core business logic (OpenAI, Chart adapter)
├── schemas/         # Zod validation schemas
└── types/           # TypeScript type definitions
```

## Features

- 🎨 Natural language to chart conversion
- 📊 Multiple chart types (bar, line, pie, doughnut, etc.)
- ✅ Strict JSON schema validation
- 🔄 Automatic retry logic for API failures
- 🎯 Real-time chart preview
- 💅 Modern, responsive UI

## MVP Scope

This is an MVP focused on core functionality:
- ✅ Prompt input and chart generation
- ✅ Chart preview and rendering
- ✅ Error handling and retry logic
- ❌ Authentication (future)
- ❌ Payment integration (future)
- ❌ User dashboards (future)

