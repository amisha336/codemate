import mongoose from "mongoose";

const CallSchema = new mongoose.Schema(
  {
    callerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, required: true, enum: ["voice", "video"] },
    status: {
      type: String,
      required: true,
      enum: ["ringing", "answered", "rejected", "not_answered", "ended"],
      default: "ringing"
    },
    startedAt: { type: Date },
    endedAt: { type: Date }
  },
  { timestamps: true }
);

export const Call = mongoose.model("Call", CallSchema);

