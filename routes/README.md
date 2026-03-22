# API Blog - INF222

API backend pour la gestion d'articles de blog.

## Installation
npm install

## Lancer le serveur
node server.js

Le serveur démarre sur : http://localhost:3000

## Endpoints

| Méthode | Endpoint                        | Description         |
|---------|---------------------------------|---------------------|
| POST    | /api/articles                   | Créer un article    |
| GET     | /api/articles                   | Lister les articles |
| GET     | /api/articles/:id               | Voir un article     |
| PUT     | /api/articles/:id               | Modifier un article |
| DELETE  | /api/articles/:id               | Supprimer           |
| GET     | /api/articles/search?query=mot  | Rechercher          |