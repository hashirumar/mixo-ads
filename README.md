📊 Mixo Ads: Campaign Performance Monitor
A high-performance analytics dashboard built for the Mixo Ads frontend challenge. This project demonstrates real-time data streaming (SSE), interactive visualizations, and a modern "SaaS-style" dark UI.

🚀 The Tech Stack
I chose these tools to leverage the latest React ecosystem features and ensure the UI remains snappy even with high-frequency data updates.

Framework: Next.js 16 (App Router) + React 19

Styling: Tailwind CSS 4 + Shadcn UI (Radix primitives)

State & Logic: TanStack Query v5 (Server state) + Zod (Validation)

Visuals: Recharts + Lucide Icons

Real-time: Server-Sent Events (SSE) for live metric streaming

🛠️ Getting Started
Prerequisites
Node.js 18.x or higher

A package manager (npm, pnpm, or yarn)

Quick Start
Clone & Enter: git clone <repo-url> && cd campaign-dashboard

Install: npm install

Launch: npm run dev

View: Navigate to http://localhost:3000

🏗️ Architecture & Features
1. Real-time Sync (SSE)
Unlike standard polling, this dashboard uses Server-Sent Events via a custom useRealtimeInsights hook. It establishes a single persistent connection to stream live campaign metrics directly into the UI components.

2. Intelligent Data Fetching
Used TanStack Query to handle the heavy lifting of API interaction:

Auto-refetching: Data stays fresh when you refocus the window.

Smart Caching: Avoids redundant network requests.

Graceful Fallbacks: If the API is down, the UI seamlessly transitions to local mock data to prevent a broken experience.

3. Comprehensive Error Handling
The lib/api.ts client is built to intercept and handle specific API quirks, including 429 Rate Limiting (with retry_after logic) and standard HTTP errors, surfacing them via toast notifications.

📂 Project Structure
/app: Routing and global styles.

/components: Atomic UI parts (Shadcn) and complex business components (Table, Charts).

/hooks: Logic for data fetching (use-campaigns) and live streaming (use-realtime-insights).

/lib: API client configuration and utility functions.

📡 API Reference
Base URL: https://mixo-fe-backend-task.vercel.app/

Key Endpoints: * GET /campaigns (Fetch list)

GET /campaigns/insights/aggregate (KPI Totals)

GET /campaigns/insights/stream (Live SSE feed)