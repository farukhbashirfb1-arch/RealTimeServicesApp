import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { createTicket, myTickets, updateTicket } from '../controllers/ticketController.js';
const r=Router();
r.use(auth);
r.post('/', createTicket);
r.get('/', myTickets);
r.patch('/:id', requireRole('admin'), updateTicket);
export default r;
