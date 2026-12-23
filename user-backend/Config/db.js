const mongoose = require("mongoose");
const connectionString = process.env.connection_string;
mongoose
  .connect(connectionString)
  .then((res) => {
    console.log("mangoose Database connected to  Server");
  })
  .catch((err) => {
    console.log("connection failed", err);
  });
module.exports = connectionString;
