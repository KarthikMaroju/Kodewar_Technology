# Kodework AI Academy

**Learn. Build. Deploy. Innovate.**  
Industry-Ready 12-Week (240-Hour) AI Engineering Internship and Learning Management Platform built for **Kodework** (Visakhapatnam, Andhra Pradesh, India).

## Architecture Overview

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4 (dark & light theme support), Lucide React, Recharts.
- **Backend**: Express (`server.ts`) serving REST endpoints under `/api/*`, rate limiting, Zod validation, `scrypt` password hashing, and HMAC-signed session tokens held strictly in memory.
- **AI Integration**: Server-side `@google/genai` SDK using the Interactions API (`gemini-helium`) for curriculum Q&A, structured JSON quiz generation, and citation-backed RAG demonstrations. No API keys are ever exposed to the browser.
- **Database Blueprint**: Complete 27-table relational MySQL schema included in `prisma/schema.prisma`. In the interactive preview environment, Demo Mode records persist safely in browser `localStorage` with a **Reset Demo Data** action in the Admin Console.

## Key Modules & Portals

- **Public Portal**: Landing page, verified Internship Program overview (12 Weeks, 240 Hours, 70% Practical / 30% Theory), 9-Module Curriculum with syntax-highlighted code walkthroughs, Interactive 12-Week Roadmap, AI Project Lab (with Resume Matcher, Inventory Threshold Simulator, and RAG Sandbox), Searchable Official Resource Library, Application Form with Reference Tracking, and Public Certificate Verification.
- **Student Dashboard**: Circular course progress, Recharts module & quiz trend charts, Assignments submission, Timed 10-question Quizzes (90 total questions with answers hidden until submit), Server-side AI Learning Assistant, 100-Mark Evaluation Breakdown, Certificate Eligibility & Print/PDF, Profile & Settings.
- **Mentor Portal**: Cohort-scoped student tracking, assignment creation & grading, project milestone approval, interactive Attendance Matrix (`P`/`L`/`A`), 100-Mark Evaluation Rubric sliders, Cohort CSV export, and AI Quiz Generator.
- **Administrator Console**: Cohort analytics, User & RBAC management, Batch creation, Application review pipeline, Certificate approvals/revocations, Configurable Company Branding, Architecture & Prisma schema overview, Audit Logs, and Demo Data reset.

## Environment Variables

Configure via `.env` (or AI Studio **Settings > Secrets**):

```env
GEMINI_API_KEY="YOUR_SERVER_SIDE_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
# Optional external MySQL deployment string for prisma/schema.prisma
DATABASE_URL="mysql://user:password@host:3306/kodework_ai_academy"
```

## Scripts

```bash
npm install       # Install dependencies
npm run dev       # Start Express + Vite dev server on port 3000
npm run lint      # Type-check with TypeScript
npm run build     # Build client bundle and server.js
npm run start     # Run production server
```
