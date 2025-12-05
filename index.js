const express = require("express");
const app = express();

app.use(express.json());

app.get("/hello", (req, res) => {
  res.json({ message: "Hello Keploy!" });
});

app.post("/sum", (req, res) => {
  const { a, b } = req.body;
  res.json({ sum: a + b });
});

app.listen(3000, "0.0.0.0", () => console.log("Server running on port 3000"));

