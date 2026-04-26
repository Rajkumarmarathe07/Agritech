import mongoose from 'mongoose';

const dealershipSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    tools: [{ type: String, trim: true }],
    rating: { type: Number, required: true, min: 0, max: 5 },
    image: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Dealership', dealershipSchema);
