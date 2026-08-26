import express from 'express';
import {
  getPortfolio,
  createPortfolio,
  updatePortfolio,
  deletePortfolio,
} from '../controllers/portfolioController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getPortfolio).post(protect, createPortfolio);
router.route('/:id').put(protect, updatePortfolio).delete(protect, deletePortfolio);

export default router;
