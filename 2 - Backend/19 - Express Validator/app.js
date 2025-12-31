const express = require("express");
const { registerValidator } = require("./middleware/validator.middleware");

const app = express();

app.use(express.json());
app.post("/register", registerValidator, (req, res) => {
  const { username, email, password } = req.body;

  res.status(201).json({
    message: 'User registered successfully',
    username, email, password
  })
});

app.listen(3000, () => {
  console.log(`Server running on port 3000`);
});
