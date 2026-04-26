import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    season: { type: String, required: true, trim: true },
    soilType: { type: String, required: true, trim: true },
    waterReq: { type: String, required: true, trim: true },
    fertilizers: [{ type: String, trim: true }],
    yield: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Crop', cropSchema);
