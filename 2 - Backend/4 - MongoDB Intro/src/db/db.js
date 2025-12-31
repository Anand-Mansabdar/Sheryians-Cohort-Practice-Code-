const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(
      "mongodb+srv://Anand04:1DBk7kvtXzu2OTmg@cluster0.gqbmrq4.mongodb.net/cohort"
    )
    .then(() => {
      console.log("Connected to DB");
    });
}


module.exports = connectDB;