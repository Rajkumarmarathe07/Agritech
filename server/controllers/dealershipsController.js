import Dealership from '../models/Dealership.js';
import asyncHandler from '../middleware/asyncHandler.js';

export const getDealerships = asyncHandler(async (req, res) => {
  const query = {};
  if (req.query.tool && req.query.tool !== 'All') {
    query.tools = req.query.tool;
  }

  const dealerships = await Dealership.find(query).sort({ rating: -1 });
  res.json({ success: true, data: dealerships });
});

export const getDealershipById = asyncHandler(async (req, res) => {
  const dealership = await Dealership.findById(req.params.id);
  if (!dealership) {
    res.status(404);
    throw new Error('Dealership not found');
  }
  res.json({ success: true, data: dealership });
});

export const createDealership = asyncHandler(async (req, res) => {
  const dealership = await Dealership.create(req.body);
  res.status(201).json({ success: true, data: dealership });
});

export const updateDealership = asyncHandler(async (req, res) => {
  const dealership = await Dealership.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!dealership) {
    res.status(404);
    throw new Error('Dealership not found');
  }
  res.json({ success: true, data: dealership });
});

export const deleteDealership = asyncHandler(async (req, res) => {
  const dealership = await Dealership.findByIdAndDelete(req.params.id);
  if (!dealership) {
    res.status(404);
    throw new Error('Dealership not found');
  }
  res.json({ success: true, message: 'Dealership deleted successfully' });
});
