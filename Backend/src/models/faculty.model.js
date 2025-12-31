import mongoose, { Schema } from "mongoose";

const FacultySchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    name: { type: String },
    employee_code: { type: String },
    department: { type: String },
    qualification: { type: String },
    experience_years: { type: Number },
    subjects: [{ type: Schema.Types.ObjectId, ref: "Subject" }], // optional
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

export default mongoose.model("Faculty", FacultySchema);
