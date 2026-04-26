import Honoree from '../models/Honoree.js';
import Submission from '../models/Submission.js';
import asyncHandler from '../middleware/asyncHandler.js';
import { categories } from '../data/seedData.js';

export const getCategories = asyncHandler(async (req, res) => {
  res.json({ success: true, data: categories });
});

export const getHonorees = asyncHandler(async (req, res) => {
  const honorees = await Honoree.find().sort({ createdAt: -1 });
  res.json({ success: true, data: honorees });
});

export const createHonoree = asyncHandler(async (req, res) => {
  const honoree = await Honoree.create(req.body);
  res.status(201).json({ success: true, data: honoree });
});

export const updateHonoree = asyncHandler(async (req, res) => {
  const honoree = await Honoree.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!honoree) {
    res.status(404);
    throw new Error('Honoree not found');
  }
  res.json({ success: true, data: honoree });
});

export const deleteHonoree = asyncHandler(async (req, res) => {
  const honoree = await Honoree.findByIdAndDelete(req.params.id);
  if (!honoree) {
    res.status(404);
    throw new Error('Honoree not found');
  }
  res.json({ success: true, message: 'Honoree deleted successfully' });
});

export const getSubmissions = asyncHandler(async (req, res) => {
  const submissions = await Submission.find().sort({ createdAt: -1 });
  res.json({ success: true, data: submissions });
});

export const createSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.create(req.body);
  res.status(201).json({ success: true, data: submission });
});

export const updateSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!submission) {
    res.status(404);
    throw new Error('Submission not found');
  }
  res.json({ success: true, data: submission });
});

export const deleteSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findByIdAndDelete(req.params.id);
  if (!submission) {
    res.status(404);
    throw new Error('Submission not found');
  }
  res.json({ success: true, message: 'Submission deleted successfully' });
});

export const approveSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.params.id);
  if (!submission) {
    res.status(404);
    throw new Error('Submission not found');
  }

  const honoree = await Honoree.create({
    name: submission.name,
    category: submission.category,
    year: submission.year,
    title: submission.title,
    description: submission.description,
    image: submission.image,
    achievements: submission.achievements,
  });

  submission.status = 'approved';
  await submission.deleteOne();

  res.json({ success: true, data: honoree });
});

export const rejectSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.params.id);
  if (!submission) {
    res.status(404);
    throw new Error('Submission not found');
  }
  await submission.deleteOne();
  res.json({ success: true, message: 'Submission rejected successfully' });
});
