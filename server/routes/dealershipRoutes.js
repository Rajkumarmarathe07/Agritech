import express from 'express';
import {
  getDealerships,
  getDealershipById,
  createDealership,
  updateDealership,
  deleteDealership,
} from '../controllers/dealershipsController.js';

const router = express.Router();

router.route('/').get(getDealerships).post(createDealership);
router.route('/:id').get(getDealershipById).put(updateDealership).delete(deleteDealership);

export default router;
