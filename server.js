// Express server for the dashboard (Project 3)
const express = require("express");
const items = require("./data"); // array of users and posts

const app = express();

// process.env reads the environment variables, if one is not set it uses the value after ||
const PORT = process.env.PORT || 3000;
const GREETING = process.env.GREETING || "Add your profile and keep track of your tasks below ♡";

// middleware runs before the routes
app.use(express.json()); // JSON string to object

// log every request, next() moves on to the route
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// show the HTML, CSS and JS files from the public folder
app.use(express.static("public"));

// send the greeting to the page
app.get("/api/greet", (req, res) => {
  res.json({ message: GREETING });
});

// get all the items (type is "users" or "posts", if it is not there it sends everything)
app.get("/api/items", (req, res) => {
  const type = req.query.type;

  if (type) {
    // filter keeps only the items that match the type
    res.json(items.filter((item) => item.type === type));
  } else {
    res.json(items);
  }
});

// get one item by its id
app.get("/api/items/:id", (req, res) => {
  // find gets the first item with this id
  const item = items.find((item) => item.id === Number(req.params.id));

  // if there is no item with this id
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }
  res.json(item);
});

// save a new favorite
app.post("/api/items", (req, res) => {
  // validation: the favorite can't be empty
  if (!req.body || !req.body.itemKey) {
    return res.status(400).json({ error: "itemKey is required" });
  }

  const newItem = { id: Date.now(), type: "favorites", itemKey: req.body.itemKey };
  items.push(newItem); // add it to the array
  res.status(201).json(newItem);
});

// catches the errors and sends a friendly message if anything goes wrong
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({ error: "Something went wrong" });
});

// start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
