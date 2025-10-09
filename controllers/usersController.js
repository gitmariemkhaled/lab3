const User = require("../models/users");
const { isValidObjectId } = require("mongoose");
const AppError = require("../utils/appError");

//  Get all users (with pagination)
const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const query = { isActive: true };

    const [users, total] = await Promise.all([
      User.find(query, { password: 0 })
        .skip(Number(skip))
        .limit(Number(limit))
        .sort({ createdAt: -1 }),
      User.countDocuments(query),
    ]);

    res.status(200).json({
      status: "success",
      message: "Users fetched successfully",
      data: users,
      pagination: {
        page: Number(page),
        total,
        totalPages: Math.ceil(total / Number(limit)),
        limit: Number(limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

//  Get user by ID
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) throw new AppError("Invalid user ID", 400);

    const user = await User.findById(id, { password: 0 });
    if (!user) throw new AppError("User not found", 404);

    res.status(200).json({
      status: "success",
      message: "User fetched successfully",
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

//  Create new user
const createUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      throw new AppError("Name, email and password are required", 400);

    const newUser = await User.create({ name, email, password });
    const savedUser = newUser.toObject();
    delete savedUser.password;

    res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: savedUser,
    });
  } catch (err) {
    next(err);
  }
};

//  Update user
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) throw new AppError("Invalid user ID", 400);

    const { name, email } = req.body;
    const user = await User.findByIdAndUpdate(
      id,
      { name, email },
      { new: true, runValidators: true }
    );

    if (!user) throw new AppError("User not found", 404);

    const updatedUser = user.toObject();
    delete updatedUser.password;

    res.status(200).json({
      status: "success",
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (err) {
    next(err);
  }
};

//  Delete user
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) throw new AppError("Invalid user ID", 400);

    const user = await User.findByIdAndDelete(id);
    if (!user) throw new AppError("User not found", 404);

    res.status(200).json({
      status: "success",
      message: "User deleted successfully",
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
