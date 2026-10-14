# REHOTECH Ghana Limited — Digital Ecosystem

This repository is split into two autonomous, independently hostable application packages inside the `Rehotech/` project folder:

```
Rehotech/
├── frontend/               # React 19 + TypeScript + Vite + Tailwind CSS + Apollo Client
├── backend/                # Node.js + Express + Apollo Server 4 GraphQL API
└── Stakeholder Resources/  # Original Stakeholder PDFs, DOCXs, and Brand Assets
```

---

## 1. Frontend (`/frontend`)
**Hosting Target:** Vercel, Netlify, Cloudflare Pages, AWS Amplify, or S3/CloudFront.

- **Start Dev Server:**
  ```bash
  cd frontend
  npm run dev
  ```
  Runs at: `http://localhost:5173/`
- **Build Production Bundle:**
  ```bash
  cd frontend
  npm run build
  ```
  Generates production static bundle in `frontend/dist/`.
- **Environment Variables:**
  Configured in `frontend/.env`:
  ```env
  VITE_GRAPHQL_ENDPOINT="http://localhost:4000/graphql"
  VITE_GRAPHQL_ENABLE_MOCKS="false"
  ```

---

## 2. Backend (`/backend`)
**Hosting Target:** Render, Railway, DigitalOcean, Heroku, or AWS ECS/EC2.

- **Start Dev Server:**
  ```bash
  cd backend
  npm run dev
  ```
  Runs GraphQL endpoint at: `http://localhost:4000/graphql`
  Health check at: `http://localhost:4000/health`
- **Build Production:**
  ```bash
  cd backend
  npm run build
  ```
- **Run Production:**
  ```bash
  cd backend
  npm start
  ```
- **Environment Variables:**
  Configured in `backend/.env`:
  ```env
  PORT=4000
  CORS_ORIGIN=http://localhost:5173
  ```
