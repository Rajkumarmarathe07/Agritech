import Shipment from '../models/Shipment.js';
import ShipmentTimeline from '../models/ShipmentTimeline.js';
import asyncHandler from '../middleware/asyncHandler.js';

const toShipmentResponse = (shipment) => ({
  id: shipment.shipmentCode,
  origin: shipment.origin,
  destination: shipment.destination,
  carrier: shipment.carrier,
  status: shipment.status,
  riskScore: shipment.riskScore,
  eta: shipment.eta,
  vessel: shipment.vessel,
  lat: shipment.lat,
  lng: shipment.lng,
  route: shipment.route,
  weight: shipment.weight,
  volume: shipment.volume,
  commodity: shipment.commodity,
  incoterm: shipment.incoterm,
  customer: shipment.customer,
  riskFactors: shipment.riskFactors,
});

export const getShipments = asyncHandler(async (req, res) => {
  const {
    page = 1,
    pageSize = 20,
    sortBy = 'riskScore',
    sortOrder = 'desc',
    status,
    minRisk,
  } = req.query;

  const query = {};
  if (status) {
    query.status = status;
  }
  if (minRisk) {
    query.riskScore = { $gte: Number(minRisk) };
  }

  const total = await Shipment.countDocuments(query);
  const shipments = await Shipment.find(query)
    .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
    .skip((Number(page) - 1) * Number(pageSize))
    .limit(Number(pageSize));

  res.json({
    success: true,
    data: {
      items: shipments.map(toShipmentResponse),
      total,
    },
  });
});

export const getShipmentById = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findOne({ shipmentCode: req.params.id });
  if (!shipment) {
    res.status(404);
    throw new Error('Shipment not found');
  }
  res.json({ success: true, data: toShipmentResponse(shipment) });
});

export const createShipment = asyncHandler(async (req, res) => {
  const shipment = await Shipment.create({
    ...req.body,
    shipmentCode: req.body.shipmentCode ?? req.body.id,
  });
  res.status(201).json({ success: true, data: toShipmentResponse(shipment) });
});

export const updateShipment = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findOneAndUpdate(
    { shipmentCode: req.params.id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!shipment) {
    res.status(404);
    throw new Error('Shipment not found');
  }
  res.json({ success: true, data: toShipmentResponse(shipment) });
});

export const deleteShipment = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findOneAndDelete({ shipmentCode: req.params.id });
  if (!shipment) {
    res.status(404);
    throw new Error('Shipment not found');
  }
  await ShipmentTimeline.deleteMany({ shipmentCode: req.params.id });
  res.json({ success: true, message: 'Shipment deleted successfully' });
});

export const getShipmentKPIs = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find();
  const totalShipments = shipments.length;
  const atRisk = shipments.filter((shipment) => shipment.riskScore >= 70).length;
  const delayed = shipments.filter((shipment) => shipment.status === 'delayed');
  const onTime = shipments.filter((shipment) => shipment.status === 'on_time').length;

  res.json({
    success: true,
    data: {
      total_shipments: { value: totalShipments, delta: 3.2, deltaDir: 'up' },
      at_risk: { value: atRisk, delta: 12.5, deltaDir: 'up' },
      avg_delay: {
        value: delayed.length ? Number((delayed.reduce((sum, item) => sum + item.riskScore, 0) / delayed.length / 4).toFixed(1)) : 0,
        delta: 5.8,
        deltaDir: 'down',
      },
      on_time: {
        value: totalShipments ? Number(((onTime / totalShipments) * 100).toFixed(1)) : 0,
        delta: 1.2,
        deltaDir: 'up',
      },
      disruptions: { value: 12, delta: 2, deltaDir: 'down' },
    },
  });
});

export const getAtRiskShipments = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find({ riskScore: { $gte: 70 } }).sort({ riskScore: -1 });
  res.json({ success: true, data: shipments.map(toShipmentResponse) });
});

export const updateShipmentStatus = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findOneAndUpdate(
    { shipmentCode: req.params.id },
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!shipment) {
    res.status(404);
    throw new Error('Shipment not found');
  }
  res.json({ success: true, data: toShipmentResponse(shipment) });
});

export const getShipmentTimeline = asyncHandler(async (req, res) => {
  const timeline = await ShipmentTimeline.find({ shipmentCode: req.params.id }).sort({ timestamp: 1 });
  res.json({
    success: true,
    data: timeline.map((item) => ({
      event: item.event,
      timestamp: item.timestamp,
      location: item.location,
      status: item.status,
    })),
  });
});
