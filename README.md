# Écoute — Song Recommendations Site

Écoute is a music recommendation app where people can share songs, tell others what they think, and discover tracks recommended by the community. Recommendations include a title, genre, post text, and an optional YouTube or Spotify link. Songs and user accounts are stored in MongoDB.

## Features

- Register and sign in with a username and password
- Share a song recommendation with its title, genre, post text, and optional YouTube or Spotify link
- Browse the latest recommendations
- Explore trending songs ranked by upvotes
- Like recommendations and view liked songs on your profile
- Protected profile for signed-in users
- Responsive interface styled with Tailwind CSS

## Tech stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4 and Poppins
- MongoDB with Mongoose
- bcryptjs for password hashing and JSON Web Tokens for authentication

## Requirements

- Node.js 20.9 or newer and npm
- A MongoDB database, either a local instance or MongoDB Atlas

## Run locally

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/gbonsu673-ui/twitter-clone.git
   cd twitter-clone
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/song-recommendations
   JWT_SECRET=replace-this-with-a-long-random-secret
   ```

   If you use MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string. Generate a strong JWT secret with:

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

   Keep `.env.local` private; it is excluded from Git.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build (run `npm run build` first) |

## Project layout

- `app/` — App Router pages and API routes
- `app/components/` — Song submission form, recommendation cards, and trending songs
- `app/profile/` — User profile and liked recommendations
- `app/api/` — Authentication, recommendation, and like endpoints
- `lib/` — MongoDB connection and authentication helpers
- `models/` — Mongoose user and song recommendation data models

The application still uses the internal names `tweets` and `Tweet` in its API routes and database model for song recommendations.

## API overview

Authentication:

- `POST /api/auth/register` — Create an account and sign in
- `POST /api/auth/login` — Sign in
- `POST /api/auth/logout` — Sign out
- `GET /api/auth/me` — Get the current user

Song recommendations (stored under the `/api/tweets` route):

- `GET /api/tweets` — List recommendations
- `POST /api/tweets` — Create a recommendation (authentication required)
- `GET /api/tweets/:id` — Get a recommendation
- `POST /api/tweets/:id/like` — Like or unlike a recommendation (authentication required)
- `GET /api/likes` — Get the current user's liked recommendation IDs (authentication required)
