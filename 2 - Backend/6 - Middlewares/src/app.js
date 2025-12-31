const express = require('express');
const indexRoutes = require('./routes/index.routes');

const app = express()

// Middlewares
app.use((req, res, next) => {
  console.log('Middleware between app and Router')
  next();
})

app.use('/', indexRoutes);

module.exports = app;