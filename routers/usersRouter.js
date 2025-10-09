const { Router } = require("express");
const validate = require("../middlewares/validate");
const { createUserSchema, updateUserSchema } = require("../validationSchemas/userSchemas");
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/usersController");

const router = Router();

// get all users
router.get("/", getAllUsers);

// get user by id
router.get("/:id", getUserById);

// create user
router.post("/", validate(createUserSchema), createUser);

// update user
router.put("/:id", validate(updateUserSchema), updateUser);

// delete user
router.delete("/:id", deleteUser);

module.exports = router;
