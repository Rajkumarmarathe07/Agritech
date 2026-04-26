import express from 'express';
import {
  getDisruptions,
  getDisruptionById,
  createDisruption,
  updateDisruption,
  deleteDisruption,
  getActiveDisruptions,
  getDisruptionsByRegion,
  getHeatmapData,
  getCascadeGraph,
} from '../controllers/disruptionsController.js';

const router = express.Router();

router.get('/active', getActiveDisruptions);
router.get('/heatmap', getHeatmapData);
router.get('/region/:region', getDisruptionsByRegion);
router.get('/:id/cascade', getCascadeGraph);
router.route('/').get(getDisruptions).post(createDisruption);
router.route('/:id').get(getDisruptionById).put(updateDisruption).delete(deleteDisruption);

export default router;
