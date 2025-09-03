const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for JSON
app.use(bodyParser.json());

// Middleware for plain text / XML
app.use(bodyParser.text({ type: "*/*" }));

// Test endpoint
app.post("/test", (req, res) => {
  console.log("📥 Raw body received:");
  console.log(req.body); // Will log XML exactly as sent

  res.json({
    status: "ok",
    message: "Received payload",
    raw: req.body
  });
});

// Simple health check
app.get("/", (req, res) => {
  res.send("✅ Test API is running");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
