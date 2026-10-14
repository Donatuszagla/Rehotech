# REHOTECH Ghana Limited — Digital Ecosystem Master Plan

**Project:** Corporate Parent Hub & Division 1 (Rehotech Driving School)  
**Client / Entity:** Rehotech Ghana Limited  
**Founder / CEO:** Mr. Stephen Otoo  
**Tagline:** *Engineering Progress · Driving Solutions · Building Futures*  
**Headquarters:** Kumasi, Ashanti Region, Ghana (with Greater Accra Hub & Regional Outreach)  
**Primary Contact:** 024 374 4631 / +233 24 374 4631 / `info@rehotechgh.com`  
**Frontend URL:** `http://localhost:5173/` (`/frontend`)  
**Backend API:** `http://localhost:4000/graphql` (`/backend`)  
**Architecture:** Separated Standalone Folders for Independent Hosting  
**Status:** Both Packages Operational & Validated  

---

## 1. Directory Structure for Independent Hosting

The project is structured into two completely independent, self-contained packages inside the `Rehotech/` folder:

```
Rehotech/
├── frontend/                         # Standalone Frontend Application
│   ├── .env                          # Frontend environment (VITE_GRAPHQL_ENDPOINT=http://localhost:4000/graphql)
│   ├── .gitignore                    # Frontend git rules
│   ├── package.json                  # React 19, TypeScript, Vite, Tailwind CSS, Apollo Client
│   ├── tsconfig.json                 # TypeScript config
│   ├── vite.config.ts                # Vite config
│   ├── tailwind.config.js            # Brand tokens (Navy, Cobalt, Gold, Space Grotesk)
│   ├── index.html                    # SEO tags & typography links
│   ├── public/logo.jpeg              # Brand emblem asset
│   ├── dist/                         # Production bundle ready for hosting
│   └── src/                          # Two-tier navigation, pages, components, GraphQL client
│
├── backend/                          # Standalone Node.js Backend Application
│   ├── .env                          # Backend environment (PORT=4000, CORS)
│   ├── .gitignore                    # Backend git rules
│   ├── package.json                  # Node.js, Express, Apollo Server 4, CORS
│   ├── tsconfig.json                 # NodeNext TypeScript config
│   ├── dist/                         # Compiled JavaScript output
│   └── src/
│       ├── index.ts                  # Server entry point with CORS & Health check
│       ├── schema.ts                 # Typed GraphQL SDL Schema
│       ├── resolvers.ts              # Query & Mutation business logic
│       └── data/seedData.ts          # Stakeholder-verified company, course & package data
│
├── Stakeholder Resources/            # Original client documents, guides, and assets
├── package.json                      # Root workspace runner scripts
└── README.md                         # Deployment and running guide
```

---

## 2. Independent Hosting Guide

### Frontend (`Rehotech/frontend`)
- **Target Platforms:** Vercel, Netlify, Cloudflare Pages, AWS Amplify, Firebase Hosting, S3/CloudFront.
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables to Set on Host:**
  ```env
  VITE_GRAPHQL_ENDPOINT="https://your-production-backend.com/graphql"
  VITE_GRAPHQL_ENABLE_MOCKS="false"
  ```

### Backend (`Rehotech/backend`)
- **Target Platforms:** Render, Railway, DigitalOcean App Platform, Fly.io, Heroku, AWS ECS/EC2.
- **Root Directory:** `backend`
- **Build Command:** `npm run build`
- **Start Command:** `npm start` (or `npm run dev` for auto-reloading)
- **Environment Variables to Set on Host:**
  ```env
  PORT=4000
  NODE_ENV=production
  CORS_ORIGIN="https://your-production-frontend.com"
  ```

---

## 3. Verified Endpoints & Build Health

- **Frontend Production Build:** ✅ Clean exit with code 0 (`frontend/dist/` generated in 7.2s).
- **Backend Production Build:** ✅ Clean exit with code 0 (`tsc` compiled into `backend/dist/`).
- **Frontend Live Dev:** ✅ Active on `http://localhost:5173/`.
- **Backend Live API:** ✅ Active on `http://localhost:4000/graphql` and healthcheck at `http://localhost:4000/health`.
