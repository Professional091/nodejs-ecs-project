const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Root endpoint
app.get('/', (req, res) => {
  res.send('Hello from ECS!');
});

// Extra endpoint: returns server time
app.get('/time', (req, res) => {
  res.json({ serverTime: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
