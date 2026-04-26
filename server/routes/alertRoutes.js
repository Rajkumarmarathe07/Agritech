import express from 'express';
import {
  getAlerts,
  getUnreadAlerts,
  createAlert,
  updateAlert,
  deleteAlert,
  markAlertRead,
  markAllAlertsRead,
} from '../controllers/alertsController.js';

const router = express.Router();

router.get('/unread', getUnreadAlerts);
router.patch('/read-all', markAllAlertsRead);
router.patch('/:id/read', markAlertRead);
router.route('/').get(getAlerts).post(createAlert);
router.route('/:id').put(updateAlert).delete(deleteAlert);

export default router;
