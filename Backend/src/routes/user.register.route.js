import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  changePassword,
  getCurrentUser,
} from "../controllers/auth.controller.js";
import { verifyjwt } from "../middlewares/authmiddleware.js";

const userrouter = Router();

/* ======================
   AUTH ROUTES
====================== */

userrouter.route("/register").post(registerUser);

userrouter.route("/login").post(loginUser);

userrouter.route("/logout").post(verifyjwt, logoutUser);

userrouter.route("/change-password").post(verifyjwt, changePassword);

userrouter.route("/me").get(verifyjwt, getCurrentUser);

export { userrouter };
