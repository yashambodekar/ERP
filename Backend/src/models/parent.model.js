import mongoose, { Schema } from "mongoose";

const ParentSchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    name: { type: String },
    relation: { type: String }, // e.g., Father / Mother / Guardian
    phone: { type: String },
    email: { type: String },
    students: [{ type: Schema.Types.ObjectId, ref: "Student" }],
  },
  { timestamps: true }
);

export default mongoose.model("Parent", ParentSchema);
