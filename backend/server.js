const express = require('express');
const path = require('path');
const cors = require('cors');
const app = express();

// === Middleware ===
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// === Statische Dateien vom React Build ===
const buildPath = path.join(__dirname, '../frontend/build');
app.use(express.static(buildPath));

// === API Routen ===
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello vom Backend!' });
});

app.post('/api/data', (req, res) => {
  try {
    res.json({ success: true, data: req.body });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// === Alle anderen Routen auf React index.html umleiten ===
// !!! Wichtig: Standard Express verwenden, kein extra Router
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});

// === Server starten ===
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend läuft auf http://localhost:${PORT}`);
});
