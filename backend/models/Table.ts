import mongoose, { Schema } from 'mongoose';

const tableSchema = new Schema(
  {
    cafeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Cafe',
      required: true,
    },
    tableNumber: {
      type: String,
      required: true,
    },
    qrCodeUrl: {
      type: String, // URL to the QR code image stored in Firebase or locally
    },
  },
  { timestamps: true }
);

export const Table = mongoose.model('Table', tableSchema);
