const { model, get } = require("mongoose");
const User = require("../models/user");

async function handleGetAllUsers(req, res) {
  const allDBUsers = await User.find({});
  return res
    .status(200)
    .json({ msg: "Users fetched successfully", ...allDBUsers });
}

async function handleGetUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ msg: "User does not exist" });
  return res.status(200).json({ msg: "User fetched successfully", user });
}

async function handleCreateUser(req, res) {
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
}

async function handleEditUser(req, res) {
  const body = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, {
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    gender: body.gender,
    jobTitle: body.job_title,
  });
  if (!user) return res.status(404).json({ msg: "User does not exist" });
  res.status(200).json({ msg: "User updated successfully", user });
}

async function handleDeleteUser(req, res) {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ msg: "User does not exist" });
  res.status(202).json({ msg: "User deleted successfully" });
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleCreateUser,
  handleEditUser,
  handleDeleteUser,
};
