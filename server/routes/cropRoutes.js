import express from 'express';
import {
  getCrops,
  getCropById,
  createCrop,
  updateCrop,
  deleteCrop,
} from '../controllers/cropsController.js';

const router = express.Router();

router.route('/').get(getCrops).post(createCrop);
router.route('/:id').get(getCropById).put(updateCrop).delete(deleteCrop);

export default router;
