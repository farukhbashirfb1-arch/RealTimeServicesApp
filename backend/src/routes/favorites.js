import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { addFavorite, myFavorites, removeFavorite } from '../controllers/favoriteController.js';
const r=Router();
r.use(auth, requireRole('seeker'));
r.get('/', myFavorites);
r.post('/', addFavorite);
r.delete('/:providerId', removeFavorite);
export default r;
