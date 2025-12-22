import { Router } from 'express';

// controllers
import AuthController from './auth.controller';

const router = Router();
const controller = new AuthController();

router.post('/login', controller.login.bind(controller));
router.get('/logout', controller.logout.bind(controller));
router.get('/refresh', controller.refresh.bind(controller));
router.post('/set-password', controller.setPassword.bind(controller));

export default router;