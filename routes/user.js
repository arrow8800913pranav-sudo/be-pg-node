const express = require("express");

const {
  handleGetAllUsers,
  handleGetUserById,
  handleCreateUser,
  handleEditUser,
  handleDeleteUser,
} = require("../controllers/user");

const router = express.Router();

router.route("/").get(handleGetAllUsers).post(handleCreateUser);

router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleEditUser)
  .delete(handleDeleteUser);

module.exports = router;
