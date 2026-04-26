import express from 'express';
import {
  getDisruptionTrends,
  getPerformanceMetrics,
  getRouteRiskScores,
  getCarrierPerformance,
  getDashboardSummary,
} from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/disruption-trends', getDisruptionTrends);
router.get('/performance', getPerformanceMetrics);
router.get('/route-risks', getRouteRiskScores);
router.get('/carriers', getCarrierPerformance);
router.get('/dashboard', getDashboardSummary);

export default router;
