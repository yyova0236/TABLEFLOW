import { Router } from 'express';
import { ManagerController } from './manager.controller';
import { auth } from "@/middleware/auth";
import { uploadAvatar } from "@/middleware/upload";

const router = Router();
const controller = new ManagerController();


router.get('/staff', auth, controller.getStaff.bind(controller));
router.delete('/staff/:staffId', auth, controller.deleteStaff.bind(controller));
router.post('/staff', auth, uploadAvatar.single("avatar"), controller.createStaff.bind(controller));

export default router;