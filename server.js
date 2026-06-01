require("dotenv").config();
const express = require("express");
const card = require("./api/card");

const app = express();
app.get("/api/card", card);

app.listen(3000, () => {
  console.log("running");
});