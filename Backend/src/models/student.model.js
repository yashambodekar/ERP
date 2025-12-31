import mongoose, { Schema } from "mongoose";

const StudentSchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    name: { type: String },
    enrollment_no: { type: String, index: true },
    roll_no: { type: String },
    admission_year: { type: Number },
    current_semester: { type: Number },
    division_id: { type: Schema.Types.ObjectId, ref: "Division" }, 
    date_of_birth: { type: Date },
    category: { type: String }, // GEN/OBC/SC/ST
    gender: { type: String },
    address: { type: String },
    status: { type: String, enum: ["ACTIVE", "ALUMNI", "DROPOUT"], default: "ACTIVE" },
    parents: [{ type: Schema.Types.ObjectId, ref: "Parent" }],
  },
  { timestamps: true }
);

export default mongoose.model("Student", StudentSchema);
