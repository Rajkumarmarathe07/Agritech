import Fertilizer from '../models/Fertilizer.js';
import asyncHandler from '../middleware/asyncHandler.js';

export const getFertilizers = asyncHandler(async (req, res) => {
  const fertilizers = await Fertilizer.find().sort({ createdAt: 1 });
  res.json({ success: true, data: fertilizers });
});

export const getFertilizerById = asyncHandler(async (req, res) => {
  const fertilizer = await Fertilizer.findById(req.params.id);
  if (!fertilizer) {
    res.status(404);
    throw new Error('Fertilizer not found');
  }
  res.json({ success: true, data: fertilizer });
});

export const createFertilizer = asyncHandler(async (req, res) => {
  const fertilizer = await Fertilizer.create(req.body);
  res.status(201).json({ success: true, data: fertilizer });
});

export const updateFertilizer = asyncHandler(async (req, res) => {
  const fertilizer = await Fertilizer.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!fertilizer) {
    res.status(404);
    throw new Error('Fertilizer not found');
  }
  res.json({ success: true, data: fertilizer });
});

export const deleteFertilizer = asyncHandler(async (req, res) => {
  const fertilizer = await Fertilizer.findByIdAndDelete(req.params.id);
  if (!fertilizer) {
    res.status(404);
    throw new Error('Fertilizer not found');
  }
  res.json({ success: true, message: 'Fertilizer deleted successfully' });
});

export const getFertilizerRecommendations = asyncHandler(async (req, res) => {
  const { crop, n, p, k } = req.body;
  let query = {};

  if (crop) {
    query = { bestFor: crop };
  }

  let recommendations = await Fertilizer.find(query).sort({ createdAt: 1 });
  if (!recommendations.length) {
    recommendations = await Fertilizer.find().sort({ createdAt: 1 });
  }

  const numericN = Number(n);
  const numericP = Number(p);
  const numericK = Number(k);

  const scored = recommendations.map((fertilizer) => {
    const score =
      Math.abs(fertilizer.n - numericN) +
      Math.abs(fertilizer.p - numericP) +
      Math.abs(fertilizer.k - numericK);

    return { ...fertilizer.toObject(), score };
  });

  scored.sort((a, b) => a.score - b.score);

  res.json({
    success: true,
    data: scored.slice(0, 3),
  });
});
