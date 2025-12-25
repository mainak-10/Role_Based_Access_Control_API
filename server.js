const express = require("express");
const app = express();
require("dotenv").config();
require("./config/db");

const user = require("./router/userRouter");
const product = require("./router/productRoute");

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api/users", user);
app.use("/api/products",product);

app.get("/", (req, res) => {
  res.send("API Running...");
});
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log("Server running on port ",port);
});
