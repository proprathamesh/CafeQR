// models/Cafe.js (or .ts if using TypeScript)

import mongoose from 'mongoose';

const cafeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ownerName: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  address: { type: String },
  rejectionReason: [{ type: String }], // URLs to uploaded documents
  documents: [{ type: String }], // URLs to uploaded documents
  isApproved: { type: Boolean, default: false }, // ✅ Admin approval flag
  createdAt: { type: Date, default: Date.now },
});

export const Cafe = mongoose.model('Cafe', cafeSchema);
