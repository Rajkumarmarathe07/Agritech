import express from 'express';
import {
  getTools,
  getToolById,
  createTool,
  updateTool,
  deleteTool,
} from '../controllers/toolsController.js';

const router = express.Router();

router.route('/').get(getTools).post(createTool);
router.route('/:id').get(getToolById).put(updateTool).delete(deleteTool);

export default router;
