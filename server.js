const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Test endpoint
app.post("/test", (req, res) => {
  console.log("📥 Received JSON:", req.body); // Logs to Render dashboard
  res.json({ status: "ok", received: req.body });
});

// Simple health check
app.get("/", (req, res) => {
  res.send("✅ Test API is running");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
