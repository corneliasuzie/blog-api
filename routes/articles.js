const express = require('express');
const router = express.Router();
const {
  creerArticle,
  lireTousArticles,
  lireArticle,
  modifierArticle,
  supprimerArticle,
  rechercherArticles
} = require('../controllers/articles');

router.post('/', creerArticle);
router.get('/', lireTousArticles);
router.get('/search', rechercherArticles);
router.get('/:id', lireArticle);
router.put('/:id', modifierArticle);
router.delete('/:id', supprimerArticle);

module.exports = router;