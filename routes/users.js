const express = require('express');
const router = express.Router();


const users = [
  { id: 1, name: 'Олена', age: 25 },
  { id: 2, name: 'Ігор', age: 30 },
  { id: 3, name: 'Марія', age: 22 }
];


router.get('/', (req, res) => {
  res.render('pug/users', { title: 'Список користувачів', users });
});


router.get('/:userId', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.userId));
  if (user) {
    res.render('pug/user', { title: 'Деталі користувача', user });
  } else {
    res.status(404).send('Користувача не знайдено');
  }
});

module.exports = router;
