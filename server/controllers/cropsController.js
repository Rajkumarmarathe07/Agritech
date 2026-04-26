import Crop from '../models/Crop.js';
import asyncHandler from '../middleware/asyncHandler.js';

export const getCrops = asyncHandler(async (req, res) => {
  const crops = await Crop.find().sort({ createdAt: 1 });
  res.json({ success: true, data: crops });
});

export const getCropById = asyncHandler(async (req, res) => {
  const crop = await Crop.findById(req.params.id);
  if (!crop) {
    res.status(404);
    throw new Error('Crop not found');
  }
  res.json({ success: true, data: crop });
});

export const createCrop = asyncHandler(async (req, res) => {
  const crop = await Crop.create(req.body);
  res.status(201).json({ success: true, data: crop });
});

export const updateCrop = asyncHandler(async (req, res) => {
  const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!crop) {
    res.status(404);
    throw new Error('Crop not found');
  }
  res.json({ success: true, data: crop });
});

export const deleteCrop = asyncHandler(async (req, res) => {
  const crop = await Crop.findByIdAndDelete(req.params.id);
  if (!crop) {
    res.status(404);
    throw new Error('Crop not found');
  }
  res.json({ success: true, message: 'Crop deleted successfully' });
});
