import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    crop: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: String, required: true, trim: true },
    farmer: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
