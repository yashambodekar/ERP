import mongoose, { Schema } from "mongoose";

const PrincipalSchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    name: { type: String },
    employee_code: { type: String },
    designation: { type: String },
    joining_date: { type: Date },
    extra_meta: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.model("Principal", PrincipalSchema);
