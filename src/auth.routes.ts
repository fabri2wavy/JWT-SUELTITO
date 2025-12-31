import { Router } from 'express';
import { login, profile } from './auth.controller';

const router = Router();

router.post('/login', login);
router.get('/profile', profile); 

export default router;