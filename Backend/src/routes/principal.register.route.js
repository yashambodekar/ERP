import { Router } from "express";
import {
  getPendingRegistrations,
  approveUser,
  rejectUser,
} from "../controllers/principal.controller.js";
import { verifyjwt } from "../middlewares/authmiddleware.js";

const principalrouter = Router();

/* ======================
   PRINCIPAL ROUTES
====================== */

// Get all pending registrations
principalrouter.route("/pending").get(verifyjwt, getPendingRegistrations);

// Approve a user
principalrouter.route("/approve/:userId").post(verifyjwt, approveUser);

// Reject a user
principalrouter.route("/reject/:userId").post(verifyjwt, rejectUser);

export { principalrouter };
