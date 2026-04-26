import mongoose from 'mongoose';

const honoreeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    achievements: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model('Honoree', honoreeSchema);
