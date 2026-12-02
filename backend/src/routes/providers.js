import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { listProviders } from '../controllers/providerController.js';
const r = Router();
r.get('/', auth, listProviders);
export default r;
