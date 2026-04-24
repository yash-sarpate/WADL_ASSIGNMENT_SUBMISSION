const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Serve static assets
app.use(express.static(path.join(__dirname, 'public')));

// Route each named page
const pages = ['starters', 'mains', 'desserts', 'drinks', 'reserve'];
pages.forEach(page => {
  app.get(`/${page}`, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', `${page}.html`));
  });
});

// Home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🍽️  Ember & Oak running at http://localhost:${PORT}`);
});
