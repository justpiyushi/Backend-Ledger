import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import * as emailService from "../services/email.service.js";
import tokenBlackListModel from "../models/blackList.model.js";

/**
 * - user register controller
 * - POST /api/auth/register
 */
export async function registerUser(req, res) {
  const { email, name, password } = req.body;

  const isEmailExist = await userModel.findOne({
    email,
  });

  if (isEmailExist) {
    return res.status(409).json({
      message: "Email already exists",
    });
  }

  const user = await userModel.create({
    email,
    name,
    password,
  });

  const token = jwt.sign(
    {
      userId: user._id,
    },
    config.JWT_SECRET,
    {
      expiresIn: "3d",
    },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User created successfully",
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });

  await emailService.sendRegistrationEmail(user.email, user.name);
}

/**
 * - user login controller
 * - POST /api/auth/login
 */
export async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({
      message: "Email doesn't exist",
    });
  }

  const isPasswordValid = user.comparePassword(password);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Email doesn't exist",
    });
  }

  const token = jwt.sign(
    {
      userId: user._id,
    },
    config.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token", token);

  console.log(user);

  res.status(200).json({
    message: "User Login Successfull",
    user: {
      email,
      name: user.name,
    },
    token,
  });
}

/**
 * - user logout controller
 * - POST /api/auth/logout
 */
export async function logoutUser(req, res) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(400).json({
      message: "Token not found",
    });
  }

  res.clearCookie("token");

  await tokenBlackListModel.create({
    token,
  });

  res.status(200).json({
    message: "user logged out successfully",
  });
}
