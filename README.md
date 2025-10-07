# Book Review Platform (MERN)

Fullstack MERN app with JWT authentication, book CRUD, and review system with ratings and average rating.

## Tech Stack
- Backend: Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcrypt, CORS, Morgan
- Frontend: React (Vite), React Router, Axios

## Monorepo Layout
- `backend/` – Express API
- `frontend/` – React SPA

## Environment Variables

Create `backend/.env` (or use `.env.example`):
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_strong_secret
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

Create `frontend/.env` (or use `.env.example`):
```
VITE_API_URL=http://localhost:5000/api
```

## Getting Started

1) Install dependencies
```
cd backend && npm install
cd ../frontend && npm install
```

2) Run backend
```
cd backend
npm run dev
```
Backend runs on `http://localhost:5000`.

3) Run frontend
```
cd ../frontend
npm run dev
```
Frontend runs on `http://localhost:5173`.

## API Overview

Base URL: `/api`

Auth
- `POST /auth/register` { name, email, password } → { user, token }
- `POST /auth/login` { email, password } → { user, token }
- `GET /auth/me` (Bearer token) → { user }

Books
- `GET /books?page=N` → { items, total, page, pages }
- `GET /books/:id` → { book, reviews, averageRating, reviewsCount }
- `POST /books` (Bearer) { title, author, description, genre, year }
- `PUT /books/:id` (Bearer + owner)
- `DELETE /books/:id` (Bearer + owner)

Reviews
- `GET /reviews/:bookId` → [ reviews ]
- `POST /reviews/:bookId` (Bearer) { rating(1-5), reviewText }
- `DELETE /reviews/:bookId` (Bearer - own review)

## Notes
- Pagination: 5 books per page (server-enforced)
- Average rating is recomputed on review create/update/delete
- JWT stored in `localStorage` on the frontend and attached as `Authorization: Bearer <token>`

## Scripts
Backend
```
npm run dev     # nodemon server
npm start       # node server
```
Frontend
```
npm run dev     # vite dev server
npm run build   # production build
npm run preview # preview production build
```

## Deployment
- Backend: Render/Heroku/AWS; set env vars and allow CORS to frontend origin
- Frontend: Netlify/Vercel; set `VITE_API_URL` to deployed backend `/api` URL

## License
MIT
