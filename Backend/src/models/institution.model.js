import mongoose, { Schema } from "mongoose";

const InstitutionSchema = new Schema(
  {
    name: { type: String, required: true },
    institute_code: { type: String },
    address: { type: String },
    contact_email: { type: String },
    contact_phone: { type: String },
    logo_url: { type: String },
    academic_year_start: { type: Date },
    academic_year_end: { type: Date },
    status: { type: String, default: "ACTIVE" },
    principal_id: { type: Schema.Types.ObjectId, ref: "User" }, // set when principal is verified/active
  },
  { timestamps: true }
);

export default mongoose.model("Institution", InstitutionSchema);
