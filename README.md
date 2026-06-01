# CyberShield Quest

Short description

CyberShield Quest is an academic prototype — an interactive browser-based training simulation that teaches social-engineering awareness through staged missions. The frontend is a static single-page app and a small Express backend provides simple in-memory auth and results endpoints for demonstration.

## Main features

- Interactive missions simulating phishing, fake websites, chat scams, and impersonation calls
- Adaptive coach and mission debriefing
- Simple user registration and login (in-memory)
- Save and list final results via backend API (in-memory)
- Lightweight static frontend served by Express

## Technologies used

- Node.js
- Express
- Plain JavaScript (vanilla) for frontend
- HTML/CSS for UI

## Project structure

- `server.js` — Express server and API endpoints
- `package.json` — project metadata and start script
- `public/` — static frontend files
  - `index.html` — main SPA markup
  - `script.js` — application logic and API calls
  - `style.css` — styles
- `.gitignore` — ignore patterns (added)
- `README.md` — this file

## Installation

1. Clone or download the repository
2. From the project root, install dependencies:

```bash
npm install
```

## Run locally

Start the server:

```bash
npm start
```

Open the app in your browser at:

http://localhost:3000

(Alternatively set `PORT` in the environment: `PORT=8080 npm start`)

## API endpoints

- POST `/api/register` — Register a new user
  - Body: `{ name, email, password }`
- POST `/api/login` — Login existing user
  - Body: `{ email, password }`
- POST `/api/results` — Save a final result
  - Body: result object (structure created by the frontend)
- GET `/api/results` — Return saved results (in-memory)

> All API calls are relative paths from the frontend and handled by the Express server when hosted together.

## Current limitations

- `users` and `results` are stored in memory (no persistence)
- Data resets when the server restarts
- Passwords are stored in plain text (not hashed)
- No email sending or verification is implemented
- No database integration yet

## Future work (non-blocking suggestions)

- Add MongoDB (or other) database for persistence
- Hash passwords with `bcrypt` and add secure sessions or JWT
- Send result reports or notifications via email
- Add an admin dashboard for results review
- Prepare CI/CD and deploy to a hosting platform with HTTPS

## Demo instructions

1. Start the server (`npm start`).
2. Open `http://localhost:3000` in your browser.
3. Click "Continue as Cyber Trainee" or register a new user (note: registration is stored in memory).
4. Enter Mission Control and open a Case File.
5. Click "Begin Investigation" and complete the mission scenario.
6. After finishing a mission, save a result and verify it via the "View Saved Results" panel.

## Academic prototype

This project is an academic prototype intended for demonstration, testing, and learning. It is not production-ready — security and persistence features would need to be added before public deployment.

---

If you'd like, I can add a short `README` section with quick deployment tips for platforms like Heroku, Railway, or Azure App Service.