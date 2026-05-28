const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  github: String,
  technologies: [String],
});

module.exports = mongoose.model("Project", ProjectSchema);