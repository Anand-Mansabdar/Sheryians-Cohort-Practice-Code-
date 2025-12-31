const express = require('express');

const router = express.Router();

router.use((req, res, next) => {
  console.log('Middleware between the Router and the API');
  next();
})

router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to home page'
  });
});

module.exports = router;
