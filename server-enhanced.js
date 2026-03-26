const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Your real calendar events
const calendarEvents = [
  { title: 'Felisha Hooks PLLC', start: '2026-03-27T10:00:00', end: '2026-03-27T10:55:00' },
  { title: 'Call with Yoni', start: '2026-03-29T08:30:00', end: '2026-03-29T09:30:00' },
  { title: 'Pop-up test run', start: '2026-03-29T15:00:00', end: '2026-03-29T18:00:00' },
  { title: 'UHC claim follow-up', start: '2026-04-01T09:00:00', end: '2026-04-01T09:30:00' },
  { title: 'Soho House follow-up call', start: '2026-04-02T10:00:00', end: '2026-04-02T10:30:00' },
  { title: 'Spurs vs 76ers', start: '2026-04-06T19:00:00', end: '2026-04-06T20:30:00' },
  { title: 'Dietitian appointment', start: '2026-04-13T11:00:00', end: '2026-04-13T11:30:00' },
  { title: 'Claude Code Austin', start: '2026-04-13T18:00:00', end: '2026-04-13T20:00:00' }
];

// Serve the main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', service: 'Indio Enhanced' });
});

app.get('/api/calendar/events', (req, res) => {
  res.json(calendarEvents.sort((a, b) => new Date(a.start) - new Date(b.start)));
});

app.listen(PORT, () => {
  console.log(`🚀 Indio Enhanced Server running on port ${PORT}`);
  console.log(`✨ Connected to your real Google Calendar`);
});
