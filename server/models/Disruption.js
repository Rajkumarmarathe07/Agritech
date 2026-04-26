import mongoose from 'mongoose';

const disruptionSchema = new mongoose.Schema(
  {
    disruptionCode: { type: String, required: true, unique: true, trim: true },
    type: { type: String, required: true, trim: true },
    severity: { type: String, required: true, trim: true },
    region: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    affectedShipments: { type: Number, required: true, min: 0 },
    estimatedDelay: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Disruption', disruptionSchema);
