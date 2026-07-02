# Netflix Clone Backend (AI Recommendations)

Implements the 6-step plan:
1. Get user information — register/login
2. Prepare a like button — `POST /api/preferences/like`
3. Store information — `movie_preferences` table
4. AI integration — Gemini prompt built from recent likes
5. Contact TMDB — searches TMDB for each AI suggestion
6. Send to frontend — `GET /api/recommendations` returns TMDB-shaped movie objects

## Setup

```bash
cd netflix-backend
npm install
cp .env.example .env
```

Fill in `.env`:
- `DB_*` — your MySQL credentials
- `JWT_SECRET` — any long random string
- `TMDB_API_KEY` — same key your frontend already uses
- `GEMINI_API_KEY` — from https://aistudio.google.com/app/apikey

Create the database and tables:

```bash
mysql -u root -p < Schema/schema.sql
```

Run the server:

```bash
npm run dev   # or: npm start
```

Server runs on `http://localhost:5000`.

## API Endpoints

### `POST /api/auth/register`
Body: `{ "name": "...", "email": "...", "password": "..." }`
Returns: `{ token, user }`

### `POST /api/auth/login`
Body: `{ "email": "...", "password": "..." }`
Returns: `{ token, user }`

### `POST /api/preferences/like`  (requires `Authorization: Bearer <token>`)
Body: `{ "movieId": 123, "movieTitle": "Inception", "genre": "Action,Sci-Fi" }`

### `GET /api/preferences/recent`  (requires auth)
Returns the user's last 5 liked movies.

### `GET /api/recommendations`  (requires auth)
Returns: `{ movies: [ ...TMDB-shaped movie objects... ] }`
This is what you feed into your existing `SlideShow` component.

## Notes
- Passwords are hashed with bcrypt, never stored in plain text.
- JWT tokens expire based on `JWT_EXPIRES_IN` (default 7 days).
- If the user hasn't liked anything yet, `/api/recommendations` returns an empty `movies` array with a message instead of erroring.
