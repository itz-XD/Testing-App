// NOTE: https://excalidraw.com/#json=bLT_y_NsOw0f8-gcwq_NF,jew2r78WdifbDW4Whq-fmA

import "dotenv/config";
import express from "express";

const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json());

// app.get("/", (req, res) => {
//   res.end("Hello world✅");
// });

// app.get("/ice-tea", (req, res) => {
//   res.send("What ice tea would you prefer?");
// });

// app.get("/twitter", (req, res) => {
//   res.send("Welcome to twitter");
// });

let teaData = [];
let nextId = 1;

// add a new tea
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(201).send(newTea);
});

// get all tea
app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});

// get a tea with id
app.get("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));

  if (!tea) {
    return res.status(404).send("404 Tea not found");
  }
  res.status(200).send(tea);
});

// update tea
app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));

  if (!tea) {
    return res.status(404).send("404 Tea not found");
  }

  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;
  res.status(200).send(tea);
});

// delete tea
app.delete("/teas/:id", (req, res) => {
  const index = teaData.findIndex((t) => t.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).send("404 tea not found");
  }

  teaData.splice(index, 1);
  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running at PORT: http://localhost:${PORT}...`);
});
