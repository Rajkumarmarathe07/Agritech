import Tool from '../models/Tool.js';
import asyncHandler from '../middleware/asyncHandler.js';

export const getTools = asyncHandler(async (req, res) => {
  const tools = await Tool.find().sort({ createdAt: 1 });
  res.json({ success: true, data: tools });
});

export const getToolById = asyncHandler(async (req, res) => {
  const tool = await Tool.findById(req.params.id);
  if (!tool) {
    res.status(404);
    throw new Error('Tool not found');
  }
  res.json({ success: true, data: tool });
});

export const createTool = asyncHandler(async (req, res) => {
  const tool = await Tool.create(req.body);
  res.status(201).json({ success: true, data: tool });
});

export const updateTool = asyncHandler(async (req, res) => {
  const tool = await Tool.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!tool) {
    res.status(404);
    throw new Error('Tool not found');
  }
  res.json({ success: true, data: tool });
});

export const deleteTool = asyncHandler(async (req, res) => {
  const tool = await Tool.findByIdAndDelete(req.params.id);
  if (!tool) {
    res.status(404);
    throw new Error('Tool not found');
  }
  res.json({ success: true, message: 'Tool deleted successfully' });
});
