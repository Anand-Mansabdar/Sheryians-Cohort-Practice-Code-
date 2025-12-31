const express = require('express')

const app = express()

let notes = []

app.use(express.json())

app.get(`/`, (req, res) => {
  res.send(`Welcome to Express JS`)
})


// Creating /notes api that recieves title and content from frontend using POST method
app.post('/notes', (req, res) => {
  let newNote = req.body
  notes.push(newNote)
  // console.log(req.body)
  res.json({
    message : "Note created successfully"
  })
})

app.get('/notes', (req, res) => {
  res.json(notes)
})

// Delete API
app.delete('/notes/:index',(req, res) => {
  const index = req.params.index;
  delete notes[index];
  res.json({
    Message : "Notes deleted successfully"
  })
})


// Update API
app.patch('/notes/:index', (req, res) => {
  const index = req.params.index;
  const { title } = req.body

  notes[index].title = title;

  res.json({
    Message : "Title updated successfully"
  })
})

app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`)
})



