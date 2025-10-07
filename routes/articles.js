const express = require('express');
const router = express.Router();

const articles = [
  { id: 1, title: 'Node.js Основи', content: 'Це базова стаття про Node.js' },
  { id: 2, title: 'Express.js для початківців', content: 'Як створити сервер з Express' },
  { id: 3, title: 'Шаблонізатори у Node', content: 'PUG та EJS для відображення сторінок' }
];


router.get('/', (req, res) => {
  res.render('ejs/articles', { title: 'Список статей', articles });
});


router.get('/:articleId', (req, res) => {
  const article = articles.find(a => a.id === Number(req.params.articleId));
  if (article) {
    res.render('ejs/article', { title: article.title, article });
  } else {
    res.status(404).send('Статтю не знайдено');
  }
});

module.exports = router;

