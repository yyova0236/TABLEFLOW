import { Router } from 'express';
import { ManagerController } from './manager.controller';
import { auth } from "@/middleware/auth";
import { uploadAvatar } from "@/middleware/upload";

const router = Router();
const controller = new ManagerController();

router.get('/staff', auth, controller.getStaff.bind(controller));
router.delete('/staff/:staffId', auth, controller.deleteStaff.bind(controller));
router.post('/staff', [auth, uploadAvatar.single("avatar") as any], controller.createStaff.bind(controller));

router.get('/tables', auth, controller.getTables.bind(controller));
router.post('/tables', auth, controller.createTable.bind(controller));
router.delete('/tables/:tableId', auth, controller.deleteTable.bind(controller));
router.put('/tables/:tableId', auth, controller.updateTable.bind(controller));

export default router;