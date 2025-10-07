const express = require('express');
const path = require('path');
const app = express();


app.use(express.static(path.join(__dirname, 'public')));


const userRoutes = require('./routes/users');
app.use('/users', userRoutes);

const articleRoutes = require('./routes/articles');
app.use('/articles', articleRoutes);


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.listen(3000, () => console.log('Server running on http://localhost:3000'));
