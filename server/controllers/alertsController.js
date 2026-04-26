import Alert from '../models/Alert.js';
import asyncHandler from '../middleware/asyncHandler.js';

const mapAlert = (alert) => ({
  id: alert.alertCode,
  severity: alert.severity,
  type: alert.type,
  title: alert.title,
  description: alert.description,
  timestamp: alert.timestamp,
  readAt: alert.readAt,
});

export const getAlerts = asyncHandler(async (req, res) => {
  const alerts = await Alert.find().sort({ timestamp: -1 });
  res.json({ success: true, data: { items: alerts.map(mapAlert), total: alerts.length } });
});

export const getUnreadAlerts = asyncHandler(async (req, res) => {
  const alerts = await Alert.find({ readAt: null }).sort({ timestamp: -1 });
  res.json({ success: true, data: alerts.map(mapAlert) });
});

export const createAlert = asyncHandler(async (req, res) => {
  const alert = await Alert.create({
    ...req.body,
    alertCode: req.body.alertCode ?? req.body.id ?? `ALT-${Date.now()}`,
  });
  res.status(201).json({ success: true, data: mapAlert(alert) });
});

export const updateAlert = asyncHandler(async (req, res) => {
  const alert = await Alert.findOneAndUpdate(
    { alertCode: req.params.id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!alert) {
    res.status(404);
    throw new Error('Alert not found');
  }
  res.json({ success: true, data: mapAlert(alert) });
});

export const deleteAlert = asyncHandler(async (req, res) => {
  const alert = await Alert.findOneAndDelete({ alertCode: req.params.id });
  if (!alert) {
    res.status(404);
    throw new Error('Alert not found');
  }
  res.json({ success: true, message: 'Alert deleted successfully' });
});

export const markAlertRead = asyncHandler(async (req, res) => {
  const alert = await Alert.findOneAndUpdate(
    { alertCode: req.params.id },
    { readAt: new Date() },
    { new: true }
  );
  if (!alert) {
    res.status(404);
    throw new Error('Alert not found');
  }
  res.json({ success: true, data: mapAlert(alert) });
});

export const markAllAlertsRead = asyncHandler(async (req, res) => {
  await Alert.updateMany({ readAt: null }, { readAt: new Date() });
  res.json({ success: true, message: 'All alerts marked as read' });
});
