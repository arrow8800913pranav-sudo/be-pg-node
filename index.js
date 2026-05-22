const express = require("express");

const userRouter = require("./routes/user");
const { conenctMongoose } = require("./connection");
const { logReqRes } = require("./middlewares");

const app = express();
const port = 8000;

//DB connection
conenctMongoose("mongodb://127.0.0.1:27017/be-pg-node-app").then(() =>
  console.log("MongoDB connection successful"),
);

//middleware
app.use(express.urlencoded({ extended: true }));
logReqRes("log.txt");
app.use("/users", userRouter);

app.listen(port, () => console.log(`Server started at port: ${port}`));
