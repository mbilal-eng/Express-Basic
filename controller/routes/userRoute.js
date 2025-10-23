// routes/userRoutes.js
// const express = require("express");
// const { getUsers, createUser } = require("../controllers/userController");
import express from "express";
import { getUsers, createUser } from "../controllers/userController";
const userRouter = express.Router();

router.get("/", getUsers);
router.post("/", createUser);

export { userRouter };
