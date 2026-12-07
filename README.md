# Twitter Clone

A Twitter-inspired social app built with Next.js. Users can register and log in, browse the tweet feed, publish tweets, and like tweets. User accounts and tweets are stored in MongoDB.

## Features

- Username and password registration and login
- Secure, HTTP-only authentication cookies
- Tweet feed sorted newest first
- Authenticated tweet creation (up to 280 characters)
- Like and unlike tweets
- Protected profile page
- Responsive interface styled with Tailwind CSS

## Tech stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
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
   MONGODB_URI=mongodb://127.0.0.1:27017/twitter-clone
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

- `app/` — App Router pages, UI components, and API routes
- `app/components/` — Header, tweet composer, tweet cards, and feed
- `app/api/` — Authentication, tweets, and likes API endpoints
- `lib/` — MongoDB connection and authentication helpers
- `models/` — Mongoose user and tweet models

## API overview

- `POST /api/auth/register` — Create an account and sign in
- `POST /api/auth/login` — Sign in
- `POST /api/auth/logout` — Sign out
- `GET /api/auth/me` — Get the current user
- `GET /api/tweets` — List tweets
- `POST /api/tweets` — Create a tweet (authentication required)
- `POST /api/tweets/:id/like` — Like or unlike a tweet (authentication required)
- `GET /api/likes` — Get the current user's liked tweet IDs (authentication required)
