const express = require('express');
const connectDB = require('./src/db/db');
const noteModel = require("./src/models/note.model");

connectDB()

const app = express();

app.use(express.json());

app.get(`/`, (req, res) => {
  res.send(`Welcome to express`)
});

app.post(`/notes`,async (req, res) => {
  const {title, content} = req.body;
  console.log(req.body);

  await noteModel.create({
    title, content
  });

  res.json({
    message : "Note Created Successfully"
  })
});

app.get('/notes',async (req, res) => {
  const notes = await noteModel.find();

  res.json({
    message : "Notes fetched Successfully!",
    notes
  })
})

app.delete('/notes/:id', async (req, res) => {
  const noteId = req.params.id
  await noteModel.findOneAndDelete({
    _id : noteId
  });

  res.json({
    message : "Note deleted successfully !"
  })
});

app.patch('/notes/:id',async (req, res) => {
  const noteId = req.params.id;
  const { title } = req.body;

  await noteModel.findOneAndUpdate({
    _id : noteId
  }, {
    title : title
  });

  res.json({
    message : "Title updated Successfully"
  })
});

app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`)
});