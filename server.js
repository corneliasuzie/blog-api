const express = require('express');
const cors = require('cors');
const articlesRoutes = require('./routes/articles');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/articles', articlesRoutes);

app.get('/', (req, res) => {
  res.json({ message: '🚀 API Blog fonctionnelle !' });
});

app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});