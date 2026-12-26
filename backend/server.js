const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
require("dotenv").config();

app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("mongo db connected"))
  .catch((err) => console.log(err));

const Contactschema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
});
const cont = mongoose.model("cont", Contactschema);
let contacts = [];

app.get("/contacts", async (req, res) => {
  const list = await cont.find();
  res.json(list);
});

app.post("/contacts", async (req, res) => {
  const contactss = await cont.create({
    name: req.body.name,
    phone: req.body.phone,
  });

  res.status(201).json(contactss);
});

app.get("/contacts/:id", async (req, res) => {
  try {
    const contactFound = await cont.findById(req.params.id);

    if (!contactFound) {
      return res.status(404).json({ message: "nhi mila contact" });
    }
    res.json(contactFound);
  } catch (error) {
    res.status(400).json({ message: "galat id" });
  }
});

app.delete("/contacts/:id", async (req, res) => {
  const deleted = await cont.findByIdAndDelete(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: "nhi mila contact" });
  }
  res.json({ message: "ho gya delete" });
});
// {
//     id: contacts.length + 1,
//     name: req.body.name,
//     phone: req.body.phone,
//   };

app.get("/", (req, res) => {
  res.send("chal rha h");
});

app.listen(5000, () => console.log("server started"));
