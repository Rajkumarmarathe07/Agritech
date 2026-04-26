import mongoose from 'mongoose';

const fertilizerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    n: { type: Number, required: true },
    p: { type: Number, required: true },
    k: { type: Number, required: true },
    bestFor: [{ type: String, trim: true }],
    type: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Fertilizer', fertilizerSchema);
