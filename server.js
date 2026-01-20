const express = require("express");
const connectDB = require("./db/connection");
const bookRoutes = require("./routes/bookRoutes");
require("dotenv").config();

const app = express();
app.use(express.json());

// Connect to DB
connectDB();

// Routes
app.use("/api/books", bookRoutes);

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
