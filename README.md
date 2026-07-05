# BuildWise

AI-powered construction marketplace. Find verified builders, compare quotes, and manage construction projects with confidence.

## Project Structure

```
├── frontend/          # React + Vite + TypeScript frontend
│   ├── src/           # Source code
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── store/
│   │   ├── types/
│   │   └── utils/
│   ├── public/
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/           # Node.js + Express backend
│   ├── src/
│   ├── prisma/
│   └── tsconfig.json
└── package.json
```

## Getting Started

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

## Build

```bash
npm run build
```

Build output goes to `frontend/dist/`.
