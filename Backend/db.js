const mongoose = require("mongoose");

const DB_URI = "mongodb://localhost:27017/flutter_todo_app";

const connection = mongoose
  .createConnection(DB_URI)
  .on("open", () => {
    console.log("Connected to MongoDB");
  })
  .on("error", (err) => {
    console.error("MongoDB connection error:", err);
  });

module.exports = connection;
