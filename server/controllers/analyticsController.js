import Shipment from '../models/Shipment.js';
import Disruption from '../models/Disruption.js';
import asyncHandler from '../middleware/asyncHandler.js';

export const getDisruptionTrends = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: [
      { month: 'Oct', disruptions: 8, delay: 14.2, onTime: 89 },
      { month: 'Nov', disruptions: 11, delay: 16.8, onTime: 87 },
      { month: 'Dec', disruptions: 15, delay: 21.3, onTime: 83 },
      { month: 'Jan', disruptions: 13, delay: 19.5, onTime: 85 },
      { month: 'Feb', disruptions: 10, delay: 17.1, onTime: 87 },
      { month: 'Mar', disruptions: 12, delay: 18.4, onTime: 86 },
    ],
  });
});

export const getPerformanceMetrics = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find();
  const totalShipments = shipments.length;
  const onTimeCount = shipments.filter((shipment) => shipment.status === 'on_time').length;
  const delayedShipments = shipments.filter((shipment) => shipment.status === 'delayed');

  res.json({
    success: true,
    data: {
      onTime: totalShipments ? Number(((onTimeCount / totalShipments) * 100).toFixed(1)) : 0,
      avgDelay: delayedShipments.length
        ? Number((delayedShipments.reduce((sum, item) => sum + item.riskScore, 0) / delayedShipments.length / 4).toFixed(1))
        : 0,
      totalShipments,
      atRisk: shipments.filter((shipment) => shipment.riskScore >= 70).length,
    },
  });
});

export const getRouteRiskScores = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find();
  const grouped = shipments.reduce((acc, shipment) => {
    if (!acc[shipment.route]) {
      acc[shipment.route] = [];
    }
    acc[shipment.route].push(shipment);
    return acc;
  }, {});

  const data = Object.entries(grouped).map(([route, items]) => ({
    route,
    risk: Math.round(items.reduce((sum, item) => sum + item.riskScore, 0) / items.length),
    shipments: items.length,
    avgDelay: Math.round(items.reduce((sum, item) => sum + item.riskScore, 0) / items.length / 3),
  }));

  res.json({ success: true, data });
});

export const getCarrierPerformance = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find();
  const grouped = shipments.reduce((acc, shipment) => {
    if (!acc[shipment.carrier]) {
      acc[shipment.carrier] = [];
    }
    acc[shipment.carrier].push(shipment);
    return acc;
  }, {});

  const data = Object.entries(grouped).map(([carrier, items]) => {
    const onTime = items.filter((item) => item.status === 'on_time').length;
    const averageRisk = items.reduce((sum, item) => sum + item.riskScore, 0) / items.length;

    return {
      carrier,
      onTime: Number(((onTime / items.length) * 100).toFixed(1)),
      avgDelay: Number((averageRisk / 4).toFixed(1)),
      reliability: Number((5 - averageRisk / 25).toFixed(1)),
    };
  });

  res.json({ success: true, data });
});

export const getDashboardSummary = asyncHandler(async (req, res) => {
  const [shipments, disruptions] = await Promise.all([Shipment.find(), Disruption.find()]);

  res.json({
    success: true,
    data: {
      kpis: {
        total_shipments: { value: shipments.length, delta: 3.2, deltaDir: 'up' },
        at_risk: { value: shipments.filter((shipment) => shipment.riskScore >= 70).length, delta: 12.5, deltaDir: 'up' },
      },
      topDisruptions: disruptions
        .sort((a, b) => b.affectedShipments - a.affectedShipments)
        .slice(0, 3)
        .map((item) => ({
          id: item.disruptionCode,
          title: item.title,
          severity: item.severity,
          affectedShipments: item.affectedShipments,
          estimatedDelay: item.estimatedDelay,
        })),
    },
  });
});
