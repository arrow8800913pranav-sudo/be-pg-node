const express = require('express')

const router = express.Router()

router
  .route("/")
  .get(async (req, res) => {
    const allDBUsers = await User.find({});
    return res
      .status(200)
      .json({ msg: "Users fetched successfully", ...allDBUsers });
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

router
  .route("/:id")
  //To get users using id
  .get(async (req, res) => {
    const user = await User.findById(req.params.id);
    return res.status(200).json({ msg: "User fetched successfully", user });
  })
  //update user with id
  .patch(async (req, res) => {
    const body = req.body;
    await User.findByIdAndUpdate(req.params.id, {
      firstName: body.first_name,
      lastName: body.last_name,
      email: body.email,
      gender: body.gender,
      jobTitle: body.job_title,
    });
    res.status(202).json({ msg: "User created successfully" });
  })
  //Deletes user
  .delete(async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.status(202).json({ msg: "User deleted successfully" });
  });

module.exports = router
