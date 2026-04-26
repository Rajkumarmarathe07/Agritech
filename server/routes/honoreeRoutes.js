import express from 'express';
import {
  getCategories,
  getHonorees,
  createHonoree,
  updateHonoree,
  deleteHonoree,
  getSubmissions,
  createSubmission,
  updateSubmission,
  deleteSubmission,
  approveSubmission,
  rejectSubmission,
} from '../controllers/honoreesController.js';

const router = express.Router();

router.get('/categories', getCategories);
router.route('/honorees').get(getHonorees).post(createHonoree);
router.route('/honorees/:id').put(updateHonoree).delete(deleteHonoree);
router.route('/submissions').get(getSubmissions).post(createSubmission);
router.route('/submissions/:id').put(updateSubmission).delete(deleteSubmission);
router.patch('/submissions/:id/approve', approveSubmission);
router.patch('/submissions/:id/reject', rejectSubmission);

export default router;
