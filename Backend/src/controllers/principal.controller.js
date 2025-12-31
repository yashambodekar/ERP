import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendEmail } from "../utils/mailer.js";


/* ============================
   GET ALL PENDING REGISTRATIONS
============================ */
export const getPendingRegistrations = asyncHandler(async (req, res) => {
  if (req.user.role_id !== "PRINCIPAL") {
    throw new ApiError(403, "Access denied");
  }

  const pendingUsers = await User.find({
    institution_id: req.user.institution_id,
    is_verified: false,
    is_active: false,
    role_id: { $in: ["STUDENT", "FACULTY", "PARENT"] },
  }).select("-password_hash");

  return res.status(200).json(
    new ApiResponse(
      200,
      pendingUsers,
      "Pending registration requests fetched"
    )
  );
});

/* ============================
   APPROVE USER REGISTRATION
============================ */
export const approveUser = asyncHandler(async (req, res) => {
  if (req.user.role_id !== "PRINCIPAL") {
    throw new ApiError(403, "Access denied");
  }

  const { userId } = req.params;
  const user = await User.findById(userId);

  if (!user) throw new ApiError(404, "User not found");

  user.is_verified = true;
  user.is_active = true;
  user.reviewed_by = req.user._id;
  user.reviewed_at = new Date();

  await user.save({ validateBeforeSave: false });

  // 📧 EMAIL SEND + DEBUG
  const mailResult = await sendEmail({
    to: user.email,
    subject: "Registration Approved 🎉",
    html: `
      <h2>Registration Approved</h2>
      <p>Hello,</p>
      <p>Your registration as <b>${user.role_id}</b> has been approved.</p>
      <p>You can now login to the ERP system.</p>
      <br/>
      <p>Regards,<br/>ERP Team</p>
    `,
  });

  if (!mailResult.success) {
    console.warn("⚠️ [MAIL] Approval email failed for:", user.email);
    console.warn("⚠️ [MAIL] Reason:", mailResult.error);
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        emailSent: mailResult.success,
        mailError: mailResult.success ? null : mailResult.error,
      },
      "User approved"
    )
  );
});


/* ============================
   REJECT USER REGISTRATION
============================ */
export const rejectUser = asyncHandler(async (req, res) => {
  if (req.user.role_id !== "PRINCIPAL") {
    throw new ApiError(403, "Access denied");
  }

  const { userId } = req.params;
  const user = await User.findById(userId);

  if (!user) throw new ApiError(404, "User not found");

  const userEmail = user.email;
  const userRole = user.role_id;

  await User.findByIdAndDelete(userId);

  const mailResult = await sendEmail({
    to: userEmail,
    subject: "Registration Rejected ❌",
    html: `
      <h2>Registration Rejected</h2>
      <p>Hello,</p>
      <p>Your registration as <b>${userRole}</b> has been rejected.</p>
      <p>Please contact the institution if needed.</p>
      <br/>
      <p>Regards,<br/>ERP Team</p>
    `,
  });

  if (!mailResult.success) {
    console.warn("⚠️ [MAIL] Rejection email failed for:", userEmail);
    console.warn("⚠️ [MAIL] Reason:", mailResult.error);
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        emailSent: mailResult.success,
        mailError: mailResult.success ? null : mailResult.error,
      },
      "User rejected"
    )
  );
});
