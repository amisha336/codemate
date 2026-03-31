import mongoose from "mongoose";

const NameSchema = new mongoose.Schema(
  {
    first: { type: String, required: true, trim: true },
    middle: { type: String, trim: true },
    last: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: NameSchema, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    contactNumber: { type: String, required: true, trim: true },
    gender: { type: String, required: true, enum: ["male", "female", "other"] },
    dob: { type: Date, required: true },
    role: { type: String, required: true, default: "user" },
    country: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    startDate: { type: Date },
    endDate: { type: Date },
    profileImage: { type: String },
    skills: [{ type: String, trim: true }],
    certificates: [{ type: mongoose.Schema.Types.ObjectId, ref: "Certificate" }]
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 }, { unique: true });

export const User = mongoose.model("User", UserSchema);

