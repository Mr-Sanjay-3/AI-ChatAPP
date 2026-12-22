import {Chat} from '../controllers/chat.controller.js';

import {Router} from 'express'
const router = Router();


router.post('/chat',Chat);

export default router