import mongoose from 'mongoose';

const shipmentSchema = new mongoose.Schema(
  {
    shipmentCode: { type: String, required: true, unique: true, trim: true },
    origin: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    carrier: { type: String, required: true, trim: true },
    status: { type: String, required: true, trim: true },
    riskScore: { type: Number, required: true, min: 0, max: 100 },
    eta: { type: Date, required: true },
    vessel: { type: String, required: true, trim: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    route: { type: String, required: true, trim: true },
    weight: { type: String, default: '' },
    volume: { type: String, default: '' },
    commodity: { type: String, default: '' },
    incoterm: { type: String, default: '' },
    customer: { type: String, default: '' },
    riskFactors: [
      {
        factor: { type: String, trim: true },
        impact: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Shipment', shipmentSchema);
