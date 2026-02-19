const express = require("express");
const app = express();

app.use(express.json());

app.use("/tasks", require("../../adapters/http/task.routes"));
app.use("/tags", require("../../adapters/http/tag.routes"));

module.exports = app;
