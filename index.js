const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const usersRouter = require("./routers/usersRouter");
const postsRouter = require("./routers/postsRouter");
require("dotenv").config();

const app = express();

// middleware to parse json body
app.use(express.json());
app.use(cors());

// routes
app.use("/users", usersRouter);
app.use("/posts", postsRouter);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" Connected to MongoDB");
    app.listen(process.env.PORT, () =>
      console.log(` Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error(" MongoDB connection error:", err));
