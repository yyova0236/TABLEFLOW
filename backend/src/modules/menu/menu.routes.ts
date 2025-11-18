import { Router } from 'express';

// controllers
import {MenuController} from "@/modules/menu/menu.controller";

const controller = new MenuController();

const router = Router();

router.get('/categories', controller.getCategories.bind(controller));
router.get('/dishes', controller.getDishes.bind(controller));
// router.get('/dishes/:id', (request: Request, response: Response) => {});


export default router;