import { Router } from 'express';
import { auth } from "@/middleware/auth";

// controllers
import AuthController from './auth.controller';

const router = Router();
const controller = new AuthController();

router.post('/login', controller.login.bind(controller));
router.get('/logout', controller.logout.bind(controller));
router.get('/refresh', controller.refresh.bind(controller));
router.post('/set-password', controller.setPassword.bind(controller));
router.post('/change-password', auth, controller.changePassword.bind(controller));

export default router;