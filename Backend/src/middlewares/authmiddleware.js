import jwt from "jsonwebtoken";
import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/* =========================
   VERIFY JWT MIDDLEWARE
========================= */
export const verifyjwt = asyncHandler(async (req, _, next) => {
  // 🔹 Get token from cookie OR Authorization header
  const token =
    req.cookies?.accessToken ||
    req.headers?.authorization?.replace("Bearer ", "");

  if (!token) {
    throw new ApiError(401, "Unauthorised Request");
  }

  let decodedToken;
  try {
    decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  } catch (error) {
    throw new ApiError(401, "Invalid or Expired Access Token");
  }

  // 🔹 Fetch user (exclude password_hash)
  const user = await User.findById(decodedToken._id).select(
    "-password_hash"
  );

  if (!user) {
    throw new ApiError(401, "Invalid Access Token");
  }

  // 🔹 Attach user to request
  req.user = user;

  next();
});
