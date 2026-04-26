import mongoose from 'mongoose';

const shipmentTimelineSchema = new mongoose.Schema(
  {
    shipmentCode: { type: String, required: true, trim: true, index: true },
    event: { type: String, required: true, trim: true },
    timestamp: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
    status: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('ShipmentTimeline', shipmentTimelineSchema);
