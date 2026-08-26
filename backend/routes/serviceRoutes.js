import express from 'express';
import { getServices, createService } from '../controllers/serviceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getServices).post(protect, createService);

export default router;
