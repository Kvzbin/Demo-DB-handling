const express = require("express");
const app = express();
const path = require("path");
const userModel = require("./models/users");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/create", async (req, res) => {
  let { imgageurl, name, email } = req.body;
  let createdUser = await userModel.create({
    imgageurl,
    name,
    email,
  });

  res.redirect("/read");
});

app.get("/read", async (req, res) => {
  let users = await userModel.find();
  res.render("read", { users });
});

app.get("/edit/:id", async (req, res) => {
  let users = await userModel.findOne({ _id: req.params.id });
  res.render("edit", { users });
});

app.post("/update/:id", async (req, res) => {
  let { imageurl, name, email } = req.body;
  let users = await userModel.findOneAndUpdate(
    { _id: req.params.id },
    { name, email, imageurl },
    { returnDocument: "after" },
  );
  res.redirect("/read");
});

app.get("/delete/:id", async (req, res) => {
  let deletedUser = await userModel.findOneAndDelete({ _id: req.params.id });
  res.redirect("/read");
});

app.listen(3000, () => {
  console.log("erver is running on http://localhost:3000");
});
