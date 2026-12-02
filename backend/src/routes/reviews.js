import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { createReview } from '../controllers/reviewController.js';
const r = Router();
r.use(auth);
r.post('/', requireRole('seeker'), createReview);
export default r;
