import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";

/* =========================
   TOKEN GENERATOR
========================= */
const generateAccessToken = (user) => {
  return jwt.sign(
    {
      _id: user._id,
      role_id: user.role_id,
      institution_id: user.institution_id,
      email: user.email,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "1h",
    }
  );
};

/* =========================
   REGISTER USER
========================= */
export const registerUser = asyncHandler(async (req, res) => {
  const { email, password, role_id, institution_id, phone_number } = req.body;

  if (!email || !password || !role_id || !institution_id) {
    throw new ApiError(400, "All required fields must be provided");
  }

  const existedUser = await User.findOne({ email });
  if (existedUser) {
    throw new ApiError(409, "User already exists");
  }

  // Default approval state
  let is_verified = false;
  let is_active = false;

  // Principal is auto-approved
  if (role_id === "PRINCIPAL") {
    is_verified = true;
    is_active = true;
  }

  const user = await User.create({
    email,
    password_hash: password,
    role_id,
    institution_id,
    phone_number,
    is_verified,
    is_active,
  });

  const createdUser = await User.findById(user._id).select("-password_hash");

  return res.status(201).json(
    new ApiResponse(
      201,
      createdUser,
      role_id === "PRINCIPAL"
        ? "Principal registered successfully"
        : "Registration successful. Pending principal approval"
    )
  );
});

/* =========================
   LOGIN USER
========================= */
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(401, "User not registered");
  }

  // Approval check
  if (!user.is_verified || !user.is_active) {
    throw new ApiError(
      403,
      "Your account is pending approval by the principal"
    );
  }

  const isPasswordCorrect = await user.isPasswordCorrect(password);
  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid credentials");
  }

  user.last_login_at = new Date();
  await user.save({ validateBeforeSave: false });

  const accessToken = generateAccessToken(user);

  const loggedInUser = await User.findById(user._id).select("-password_hash");

  return res
    .status(200)
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,        // IMPORTANT for localhost
      sameSite: "lax",
    })
    .json(
      new ApiResponse(
        200,
        { user: loggedInUser },
        "Login successful"
      )
    );
});

/* =========================
   LOGOUT USER
========================= */
export const logoutUser = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .clearCookie("accessToken", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    })
    .json(new ApiResponse(200, {}, "User logged out successfully"));
});

/* =========================
   CHANGE PASSWORD
========================= */
export const changePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword, confirmPassword } = req.body;

  if (!oldPassword || !newPassword || !confirmPassword) {
    throw new ApiError(400, "All fields are required");
  }

  if (newPassword !== confirmPassword) {
    throw new ApiError(400, "New and confirm password must match");
  }

  const user = await User.findById(req.user._id);

  const isCorrect = await user.isPasswordCorrect(oldPassword);
  if (!isCorrect) {
    throw new ApiError(401, "Old password is incorrect");
  }

  user.password_hash = newPassword;
  user.password_changed_at = new Date();

  await user.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Password changed successfully"));
});

/* =========================
   GET CURRENT USER
========================= */
export const getCurrentUser = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, req.user, "User fetched successfully")
  );
});
