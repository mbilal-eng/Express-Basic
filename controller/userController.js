// controllers/userController.js
// const User = require("../models/User");
import { User } from "../models/userModel";

// Get all users
const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// Create a new user
const createUser = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};

export { getUsers, createUser };
