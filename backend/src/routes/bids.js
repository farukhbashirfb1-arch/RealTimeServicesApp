import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { createBid, myBids } from '../controllers/bidController.js';
const r = Router();
r.use(auth);
r.post('/:requestId', requireRole('provider'), createBid);
r.get('/mine', requireRole('provider'), myBids);
export default r;
