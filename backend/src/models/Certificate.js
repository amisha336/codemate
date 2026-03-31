import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    image: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true }
  },
  { timestamps: true }
);

export const Certificate = mongoose.model("Certificate", CertificateSchema);

