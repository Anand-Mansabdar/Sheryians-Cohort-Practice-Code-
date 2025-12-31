const express = require('express');

const app = express()

const PORT = 3000;

// app.get('/', (req, res) => {
//   res.send(`Notes Homepage`);
// })

let notes = []

app.use(express.json())

// We have to send title and description from frontend to backend. Done through POSTMAN
app.post('/notes', (req, res) => {
  console.log(req.body); // req.body cannot read data from middleware directly. Hence we need to use a middleware (app.use(express.json()))
  notes.push(req.body);
  res.json({
    message : "Note added successfully",
    notes : notes
  })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});