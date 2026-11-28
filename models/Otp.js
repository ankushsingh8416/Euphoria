import mongoose from "mongoose";

// Stored in Mongo (not memory) so OTPs survive across serverless instances.
const OtpSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  sentAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true, index: { expires: 0 } }, // TTL cleanup
});

export default mongoose.models.Otp || mongoose.model("Otp", OtpSchema);
