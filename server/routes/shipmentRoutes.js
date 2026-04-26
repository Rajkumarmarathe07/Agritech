import express from 'express';
import {
  getShipments,
  getShipmentById,
  createShipment,
  updateShipment,
  deleteShipment,
  getShipmentKPIs,
  getAtRiskShipments,
  updateShipmentStatus,
  getShipmentTimeline,
} from '../controllers/shipmentsController.js';

const router = express.Router();

router.get('/kpis', getShipmentKPIs);
router.get('/at-risk', getAtRiskShipments);
router.get('/:id/timeline', getShipmentTimeline);
router.patch('/:id/status', updateShipmentStatus);
router.route('/').get(getShipments).post(createShipment);
router.route('/:id').get(getShipmentById).put(updateShipment).delete(deleteShipment);

export default router;
