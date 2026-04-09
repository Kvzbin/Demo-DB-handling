const mongoose = require("mongoose");

mongoose.connect(`mongodb://127.0.0.1:27017/testdb`);

const userSchema = mongoose.Schema({
  imgageurl: String,
  name: String,
  email: String,
});

module.exports = mongoose.model("user", userSchema);
