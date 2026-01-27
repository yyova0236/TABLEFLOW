import { Router } from 'express';
import { ManagerController } from './manager.controller';
import {auth} from "@/middleware/auth";

const router = Router();
const controller = new ManagerController();


router.get('/staff', auth, controller.getStaff.bind(controller));
router.delete('/staff/:staffId', auth, controller.deleteStaff.bind(controller));

export default router;