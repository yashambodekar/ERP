import nodemailer from "nodemailer";

export const sendEmail = async ({ to, subject, html }) => {
  console.log("📨 [MAIL] Attempting to send email...");
  console.log("📨 [MAIL] To:", to);
  console.log("📨 [MAIL] Subject:", subject);

  if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
    console.error("❌ [MAIL] MAIL_USER or MAIL_PASS missing in env");
    return { success: false, error: "Missing mail credentials" };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: process.env.MAIL_SERVICE || "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // ✅ Verify SMTP connection
    await transporter.verify();
    console.log("✅ [MAIL] SMTP connection verified");

    const info = await transporter.sendMail({
      from: `"ERP System" <${process.env.MAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log("✅ [MAIL] Email sent successfully");
    console.log("📧 [MAIL] Message ID:", info.messageId);
    console.log("📧 [MAIL] SMTP response:", info.response);

    return {
      success: true,
      messageId: info.messageId,
      response: info.response,
    };
  } catch (error) {
    console.error("❌ [MAIL] Failed to send email");
    console.error("❌ [MAIL] Error message:", error.message);

    return {
      success: false,
      error: error.message,
    };
  }
};
