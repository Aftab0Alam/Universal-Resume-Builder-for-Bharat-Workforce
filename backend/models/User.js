const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  photo: String, // uploaded photo URL
});

module.exports = mongoose.model("User", userSchema);
