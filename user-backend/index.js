// Loads .env file content into process .env by default
require("dotenv").config();
// express
const express = require("express");
// cors
const cors = require("cors");
// routes
const router = require("./Router/route");

// config
require("./Config/db");
// create server using express
const bookServer = express();

// use cors
bookServer.use(cors());

// middleware-application specific middleware
bookServer.use(express.json());

// use routes
bookServer.use(router);

// setup a  port number

const PORT = process.env.PORT;

bookServer.listen(PORT, () => {
  console.log(` server started running at PORT:${PORT}`);
});

// resolve api (get request to https://localhost:4000)
bookServer.get("/", (req, res) => {
  res.status(200).send("<h1> server started running...</h1>");
});
// resolve api  (get request to http://localhost:4000)
bookServer.post("/", (req, res) => {
  res.status(200).send("Post Request");
});
