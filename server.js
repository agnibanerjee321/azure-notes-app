const express = require("express");
const path = require("path");
const morgan = require("morgan");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "public")));

let notes = [];

app.get("/", (req, res) => {
  res.render("index", { notes });
});

app.post("/notes", (req, res) => {
  const text = (req.body.text || "").trim();
  if (text.length) notes.push({ id: Date.now(), text });
  res.redirect("/");
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter(n => n.id !== id);
  res.status(204).end();
});

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
