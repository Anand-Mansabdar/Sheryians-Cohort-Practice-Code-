const express = require("express")

const app = express();

app.get('/', (req, res) => {
  res.send("Welcome to home page");
})

app.get('/about', (req, res) => {
  res.send(`This is about page`);
})

app.listen(5000, () => {
  console.log(`Server running on http://localhost:5000`);
});



