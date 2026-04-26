import Disruption from '../models/Disruption.js';
import asyncHandler from '../middleware/asyncHandler.js';

const mapDisruption = (disruption) => ({
  id: disruption.disruptionCode,
  type: disruption.type,
  severity: disruption.severity,
  region: disruption.region,
  location: disruption.location,
  title: disruption.title,
  affectedShipments: disruption.affectedShipments,
  estimatedDelay: disruption.estimatedDelay,
});

export const getDisruptions = asyncHandler(async (req, res) => {
  const disruptions = await Disruption.find().sort({ severity: 1, createdAt: 1 });
  res.json({
    success: true,
    data: {
      items: disruptions.map(mapDisruption),
      total: disruptions.length,
    },
  });
});

export const getDisruptionById = asyncHandler(async (req, res) => {
  const disruption = await Disruption.findOne({ disruptionCode: req.params.id });
  if (!disruption) {
    res.status(404);
    throw new Error('Disruption not found');
  }
  res.json({ success: true, data: mapDisruption(disruption) });
});

export const createDisruption = asyncHandler(async (req, res) => {
  const disruption = await Disruption.create({
    ...req.body,
    disruptionCode: req.body.disruptionCode ?? req.body.id ?? `DIS-${Date.now()}`,
  });
  res.status(201).json({ success: true, data: mapDisruption(disruption) });
});

export const updateDisruption = asyncHandler(async (req, res) => {
  const disruption = await Disruption.findOneAndUpdate(
    { disruptionCode: req.params.id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!disruption) {
    res.status(404);
    throw new Error('Disruption not found');
  }
  res.json({ success: true, data: mapDisruption(disruption) });
});

export const deleteDisruption = asyncHandler(async (req, res) => {
  const disruption = await Disruption.findOneAndDelete({ disruptionCode: req.params.id });
  if (!disruption) {
    res.status(404);
    throw new Error('Disruption not found');
  }
  res.json({ success: true, message: 'Disruption deleted successfully' });
});

export const getActiveDisruptions = asyncHandler(async (req, res) => {
  const disruptions = await Disruption.find().sort({ estimatedDelay: -1 });
  res.json({ success: true, data: disruptions.map(mapDisruption) });
});

export const getDisruptionsByRegion = asyncHandler(async (req, res) => {
  const disruptions = await Disruption.find({ region: req.params.region }).sort({ estimatedDelay: -1 });
  res.json({ success: true, data: disruptions.map(mapDisruption) });
});

export const getHeatmapData = asyncHandler(async (req, res) => {
  const disruptions = await Disruption.find();
  const data = disruptions.map((item, index) => ({
    lat: [31.2, 51.9, 33.7, 1.3, 35.4, 22.3, 40.5][index] ?? 20 + index,
    lng: [121.5, 4.5, -118.3, 103.8, 139.6, 114.2, -74][index] ?? 70 + index,
    weight: Math.min(0.95, Number((item.affectedShipments / 150).toFixed(2))),
  }));
  res.json({ success: true, data });
});

export const getCascadeGraph = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      nodes: [
        { id: 'n1', label: 'Shanghai Port', type: 'port', risk: 0.95 },
        { id: 'n2', label: 'COSCO Fleet', type: 'carrier', risk: 0.7 },
        { id: 'n3', label: 'Long Beach', type: 'port', risk: 0.5 },
        { id: 'n4', label: 'US Rail Hub', type: 'hub', risk: 0.4 },
        { id: 'n5', label: 'Chicago DC', type: 'warehouse', risk: 0.3 },
      ],
      edges: [
        { source: 'n1', target: 'n2', weight: 0.9 },
        { source: 'n2', target: 'n3', weight: 0.7 },
        { source: 'n3', target: 'n4', weight: 0.6 },
        { source: 'n4', target: 'n5', weight: 0.4 },
      ],
    },
  });
});
