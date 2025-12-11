# FitTracker - VTU Student Full-Stack Project

This is a simple full-stack fitness tracker made for VTU engineering projects.
- Backend: Node.js + Express + SQLite
- Authentication: JWT + bcrypt
- Frontend: Plain HTML/CSS/JS (served from /public)

## What's included
- server.js (Express server)
- seed.js (creates a sample user and workouts)
- package.json
- public/ (frontend pages: index, register, login, dashboard)
- data/ (holds SQLite DB file fitness.db after first run)
- README and instructions

## Local setup (free)
1. Make sure you have Node.js installed (v16+).
2. In the project folder, install dependencies:
   ```
   npm install
   ```
3. Seed sample user (optional) - creates a user `student@vtu.edu` with password `password123`:
   ```
   npm run seed
   ```
   If you don't run seed, you can register using the register page.
4. Start the server:
   ```
   npm start
   ```
5. Open in your browser:
   ```
   http://localhost:3000
   ```

## Login info (if seeded)
- Email: student@vtu.edu
- Password: password123

## Notes for submission / viva
- The project uses SQLite located at `data/fitness.db`.
- To show the DB, open `data/fitness.db` with "DB Browser for SQLite" or run `sqlite3` commands.
- The server will create the DB automatically on first run. `npm run seed` will insert a sample user + workouts.

Good luck with your VTU submission! If you want additional features (profile page, password reset, export CSV, or nicer UI), tell me and I'll add them.
