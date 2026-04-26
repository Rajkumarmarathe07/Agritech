import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    alertCode: { type: String, required: true, unique: true, trim: true },
    severity: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    timestamp: { type: Date, required: true },
    readAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Alert', alertSchema);
