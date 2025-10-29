const express = require("express");
const path = require("path");
const PORT = process.env.PORT || 8000;
const posts = require("./routes/posts");
const logger = require("./Middleware/logger");
const errorHandler = require("./Middleware/error");
const notFound = require("./Middleware/notFound");
const { sequelize } = require("./Models/model");

const app = express();

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Logger middleware
app.use(logger);

// setup static folder/middleware
app.use(express.static(path.join(__dirname, "public")));

// Routing
app.use("/api/posts", posts);

// ErrorHandler
app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("Database connected and synced");
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();

