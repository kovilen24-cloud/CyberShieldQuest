// Simple Express server for CyberShield Quest
// Serves the static frontend files from the public folder.
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Add JSON support for API requests
app.use(express.json());

// In-memory user storage for registration and login
const users = [];

// In-memory storage for saved simulation results
const results = [];

function createUserId() {
  return `user_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

// Register a new user in memory
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const existingUser = users.find(user => user.email === normalizedEmail);
  if (existingUser) {
    return res.status(409).json({ error: 'Email already registered.' });
  }

  const newUser = {
    id: createUserId(),
    name,
    email: normalizedEmail,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  const safeUser = { id: newUser.id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt };
  res.status(201).json({ success: true, user: safeUser });
});

// Login an existing user
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = users.find(u => u.email === normalizedEmail && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const safeUser = { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
  res.json({ success: true, user: safeUser });
});

// Endpoint to save a final result to the backend
app.post('/api/results', (req, res) => {
  const result = req.body;
  if (!result || typeof result !== 'object') {
    return res.status(400).json({ error: 'Invalid result payload.' });
  }

  // Prevent duplicate entries: if a very similar result from the same user
  // was recorded within the last 15 seconds, treat as already saved.
  try {
    const incomingTime = result.completedAt ? new Date(result.completedAt).getTime() : Date.now();
    const match = results.find(r => {
      const sameUser = (result.userId && r.userId && result.userId === r.userId) || (result.userEmail && r.userEmail && result.userEmail === r.userEmail);
      if (!sameUser) return false;
      if (typeof r.missionScore !== 'undefined' && typeof result.missionScore !== 'undefined' && r.missionScore === result.missionScore) {
        const existingTime = r.completedAt ? new Date(r.completedAt).getTime() : 0;
        if (Math.abs(existingTime - incomingTime) < 15000) return true;
      }
      return false;
    });

    if (match) {
      return res.status(200).json({ success: true, saved: match, message: 'already_saved' });
    }
  } catch (e) {
    // If any error occurs during duplicate detection, continue to save.
    console.error('Duplicate check failed', e.message);
  }

  results.push(result);
  res.status(201).json({ success: true, saved: result });
});

// Endpoint to return all saved results
app.get('/api/results', (req, res) => {
  const response = results.map(result => ({
    ...result,
    userName: result.userName || 'Cyber Trainee'
  }));
  res.json(response);
});

// Serve all files inside the public directory as static assets
app.use(express.static(path.join(__dirname, 'public')));

// Default route: return index.html from public
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`CyberShield Quest running at http://localhost:${PORT}`);
});
