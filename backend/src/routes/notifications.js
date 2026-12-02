import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { myNotifications, markRead } from '../controllers/notificationController.js';
const r = Router();
r.use(auth);
r.get('/', myNotifications);
r.post('/read', markRead);
export default r;
