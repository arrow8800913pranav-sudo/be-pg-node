const express = require("express");
const data = require("./MOCK_DATA.json");
const fs = require("fs");
const mongoose = require("mongoose");
const { timeStamp } = require("console");

const app = express();
const port = 8000;

//Mongoose connection
mongoose
  .connect("mongodb://127.0.0.1:27017/be-pg-node-app")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("Error while connecting DB: ", error));

//Schema creation
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    jobTitle: {
      type: String,
    },
    gender: {
      type: String,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("user", userSchema);

//middleware
app.use(express.urlencoded({ extended: true }));

//routes
app.use((req, res, next) => {
  fs.appendFile(
    "./log.txt",
    `${Date.now()}: ${req.method}, ${req.path}\n`,
    (err, data) => {
      next();
    },
  );
});

app
  .route("/users")
  .get(async (req, res) => {
    const allDBUsers = await User.find({})
    return res.status(200).json({msg: "Users fetched successfully", ...allDBUsers});
  })
  .post(async (req, res) => {
    const body = req.body;
    if (!body.first_name || !body.email) {
      return res.status(400).json({ msg: "First name and Email required" });
    }
    const result = await User.create({
      firstName: body.first_name,
      lastName: body.last_name,
      email: body.email,
      gender: body.gender,
      jobTitle: body.job_title,
    });
    res.status(201).json({ msg: "User added successfully" });
  });

app
  .route("/users/:id")
  //To get users using id
  .get(async (req, res) => {
    const user = await User.findById(req.params.id)
    return res.status(200).json({msg: 'User fetched successfully', user});
  })
  //update user with id
  .patch(async (req, res) => {
    const body = req.body
    await User.findByIdAndUpdate(req.params.id, {
      firstName: body.first_name,
      lastName: body.last_name,
      email: body.email,
      gender: body.gender,
      jobTitle: body.job_title,
    })
    res.status(202).json({msg: "User created successfully"})
  })
  //Deletes user
  .delete(async (req, res)=>{
    await User.findByIdAndDelete(req.params.id)
    res.status(202).json({msg: "User deleted successfully"})
  })

app.listen(port, () => console.log(`Server started at port: ${port}`));
