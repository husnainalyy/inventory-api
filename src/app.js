const express = require('express');
const client = require('prom-client');
const { calculateRemaining } = require('./stock');

const app = express();
app.use(express.json());

// CPU, memory, event loop and other default Node.js metrics.
client.collectDefaultMetrics();

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.send(await client.register.metrics());
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body ?? {};
  try {
    res.json({ quantity, sold, remaining: calculateRemaining(quantity, sold) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Malformed JSON bodies also return 400 as JSON.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  res.status(status).json({ error: status === 400 ? 'invalid JSON body' : 'request failed' });
});

module.exports = app;
