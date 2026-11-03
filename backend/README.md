# Apex Fitness - Backend API Architecture

This directory contains the backend server scaffolding for the Apex Fitness Full-Stack Application.

## Proposed Tech Stack Options

- **Runtime**: Node.js 20+ / Bun / Python 3.11+
- **Framework**: Express.js / NestJS / FastAPI
- **Database**: PostgreSQL (Prisma ORM) / Supabase / MongoDB
- **Authentication**: JWT / OAuth 2.0 (Google, Apple) / Supabase Auth
- **AI Engine**: OpenAI API / Gemini API (for Biomechanical & Nutrition Coach)

## API Route Design

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/login` | POST | Authenticate user & issue JWT |
| `/api/auth/register` | POST | Register new athlete account |
| `/api/user/profile` | GET / PUT | Fetch or update user biometrics & settings |
| `/api/workouts` | GET | List workouts with category/search filters |
| `/api/workouts/:id` | GET | Fetch workout details and exercise circuits |
| `/api/workouts/session` | POST | Log a completed live workout session |
| `/api/diet/meals` | GET | Retrieve today's logged and planned meals |
| `/api/diet/meals/log` | POST | Log a consumed meal or macro entry |
| `/api/activity/today` | GET | Daily telemetry (steps, kcal, heart rate, sleep) |
| `/api/activity/water` | POST / PUT | Update daily hydration glasses |
| `/api/progress/history` | GET | Historical weight trends and body composition |
| `/api/coach/chat` | POST | Send query to AI Coach and receive recommendations |

## Getting Started

1. Copy `.env.example` to `.env`
2. Install dependencies: `npm install`
3. Run in development: `npm run dev`
