const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");
const app = express();
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/beyondchats");
app.use("/api/articles", routes);
app.listen(5000, () => console.log("Server running on port 5000"));
