# Nexus Net

A modern, dark-themed social networking web application built with a Node.js + Express + TypeScript backend and a React 18 + Vite + Tailwind CSS frontend.

## Tech Stack

| Layer    | Technology                                   |
|----------|----------------------------------------------|
| Backend  | Node.js, Express, TypeScript, Prisma, SQLite |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS v3  |
| Auth     | JWT (HS256, 7-day expiry) + bcrypt           |

## Project Structure

```
nexus-net/
├── server/    # Express API (port 3001)
└── client/    # React SPA (port 5173)
```

## Getting Started

### Backend

```bash
cd server
npm install
npx prisma db push          # create SQLite database
npm run dev                 # start dev server on :3001
```

### Frontend

```bash
cd client
npm install
npm run dev                 # start Vite on :5173
```

## Environment Variables

The server uses `JWT_SECRET=nexus-net-super-secret-jwt-key-2024` by default.  
**⚠️ In production, set a strong `JWT_SECRET` environment variable.**

```bash
JWT_SECRET=your-strong-random-secret-here node dist/index.js
```

## API Endpoints

| Method | Path                  | Auth | Description        |
|--------|-----------------------|------|--------------------|
| POST   | /api/auth/register    | ✗    | Register new user  |
| POST   | /api/auth/login       | ✗    | Login              |
| GET    | /api/users/:id        | ✓    | Get user profile   |
| GET    | /api/posts            | ✓    | Get all posts      |
| POST   | /api/posts            | ✓    | Create post        |
| DELETE | /api/posts/:id        | ✓    | Delete own post    |

## Building for Production

```bash
# Backend
cd server && npm run build

# Frontend
cd client && npm run build
```
