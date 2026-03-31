import mongoose from "mongoose";

const SkillSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    level: { type: String, trim: true }
  },
  { timestamps: true }
);

SkillSchema.index({ userId: 1, name: 1 }, { unique: true });

export const Skill = mongoose.model("Skill", SkillSchema);

