import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new Schema(
  {
    institution_id: {
      type: Schema.Types.ObjectId,
      ref: "Institution",
      required: true,
      index: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    password_hash: {
      type: String,
      required: true,
    },

    role_id: {
      type: String,
      enum: ["ADMIN", "PRINCIPAL", "FACULTY", "STUDENT", "PARENT"],
      required: true,
      index: true,
    },

    phone_number: {
      type: String,
      trim: true,
    },

    is_active: {
      type: Boolean,
      default: false, // 🔴 pending by default
    },

    is_verified: {
      type: Boolean,
      default: false,
    },

    last_login_at: {
      type: Date,
    },

    password_changed_at: {
      type: Date,
    },
  },
  { timestamps: true }
);

/* 🔐 Password Hash */
userSchema.pre("save", async function () {
  if (!this.isModified("password_hash")) return;

  this.password_hash = await bcrypt.hash(this.password_hash, 10);
  this.password_changed_at = new Date();
});

/* 🔑 Password Check */
userSchema.methods.isPasswordCorrect = function (password) {
  return bcrypt.compare(password, this.password_hash);
};

/* 🎟️ JWT */
userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      role_id: this.role_id,
      institution_id: this.institution_id,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "1h",
    }
  );
};

export const User = mongoose.model("User", userSchema);
