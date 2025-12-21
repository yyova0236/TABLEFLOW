import { Router } from 'express';

// controllers
import RestaurantController from './restaurant.controller';

const controller = new RestaurantController();
const router = Router();

router.get('/', controller.getRestaurantInfo.bind(controller));

export default router;