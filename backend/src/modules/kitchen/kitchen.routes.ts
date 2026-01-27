import { Router } from 'express';
import KitchenController from './kitchen.controller';

const controller = new KitchenController();
const router = Router();

router.get('/orders', controller.getOrdersToPrepare.bind(controller));

export default router;