// app.js - servidor da landing page estatica do zolot, na porta 5000.
const path = require('path');
const express = require('express');

const app = express();

// Serve so os arquivos da pagina: assim app.js, package.json e node_modules nao ficam publicos
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(__dirname, 'favicon.ico'));
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(5000, () => {
  console.log('zolot-site ouvindo na porta 5000');
});
