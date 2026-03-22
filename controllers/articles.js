const db = require('../database');

// Créer un article
const creerArticle = (req, res) => {
  const { titre, contenu, auteur, categorie, tags } = req.body;

  if (!titre || !contenu || !auteur) {
    return res.status(400).json({ 
      message: 'Titre, contenu et auteur sont obligatoires' 
    });
  }

  const tagsStr = Array.isArray(tags) ? tags.join(',') : tags || '';
  const sql = `INSERT INTO articles (titre, contenu, auteur, categorie, tags) 
               VALUES (?, ?, ?, ?, ?)`;

  db.run(sql, [titre, contenu, auteur, categorie, tagsStr], function(err) {
    if (err) {
      return res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
    res.status(201).json({ 
      message: 'Article créé avec succès', 
      id: this.lastID 
    });
  });
};

// Lire tous les articles
const lireTousArticles = (req, res) => {
  const { categorie, auteur, date } = req.query;
  let sql = 'SELECT * FROM articles WHERE 1=1';
  const params = [];

  if (categorie) { sql += ' AND categorie = ?'; params.push(categorie); }
  if (auteur) { sql += ' AND auteur = ?'; params.push(auteur); }
  if (date) { sql += ' AND date LIKE ?'; params.push(`${date}%`); }

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
    res.status(200).json(rows);
  });
};

// Lire un seul article
const lireArticle = (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM articles WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
    if (!row) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    res.status(200).json(row);
  });
};

// Modifier un article
const modifierArticle = (req, res) => {
  const { id } = req.params;
  const { titre, contenu, categorie, tags } = req.body;
  const tagsStr = Array.isArray(tags) ? tags.join(',') : tags || '';

  db.run(
    `UPDATE articles SET titre = ?, contenu = ?, categorie = ?, tags = ? WHERE id = ?`,
    [titre, contenu, categorie, tagsStr, id],
    function(err) {
      if (err) {
        return res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Article non trouvé' });
      }
      res.status(200).json({ message: 'Article modifié avec succès' });
    }
  );
};

// Supprimer un article
const supprimerArticle = (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM articles WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    res.status(200).json({ message: 'Article supprimé avec succès' });
  });
};

// Rechercher des articles
const rechercherArticles = (req, res) => {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ message: 'Paramètre "query" obligatoire' });
  }
  db.all(
    `SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?`,
    [`%${query}%`, `%${query}%`],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
      }
      res.status(200).json(rows);
    }
  );
};

module.exports = {
  creerArticle,
  lireTousArticles,
  lireArticle,
  modifierArticle,
  supprimerArticle,
  rechercherArticles
};