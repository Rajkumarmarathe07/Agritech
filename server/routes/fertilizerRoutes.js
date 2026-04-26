import express from 'express';
import {
  getFertilizers,
  getFertilizerById,
  createFertilizer,
  updateFertilizer,
  deleteFertilizer,
  getFertilizerRecommendations,
} from '../controllers/fertilizersController.js';

const router = express.Router();

router.post('/recommendations', getFertilizerRecommendations);
router.route('/').get(getFertilizers).post(createFertilizer);
router.route('/:id').get(getFertilizerById).put(updateFertilizer).delete(deleteFertilizer);

export default router;
