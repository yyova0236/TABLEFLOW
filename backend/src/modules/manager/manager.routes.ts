import { Router } from 'express';
import { ManagerController } from './manager.controller';
import { auth } from "@/middleware/auth";
import { uploadAvatar, uploadDishPhoto } from "@/middleware/upload";

const router = Router();
const controller = new ManagerController();

router.get('/staff', auth, controller.getStaff.bind(controller));
router.delete('/staff/:staffId', auth, controller.deleteStaff.bind(controller));
router.post('/staff', [auth, uploadAvatar.single("avatar") as any], controller.createStaff.bind(controller));

router.get('/tables', auth, controller.getTables.bind(controller));
router.post('/tables', auth, controller.createTable.bind(controller));
router.delete('/tables/:tableId', auth, controller.deleteTable.bind(controller));
router.put('/tables/:tableId', auth, controller.updateTable.bind(controller));

router.delete('/menu/dishes/:dishId', auth, controller.deleteDish.bind(controller));

router.delete('/menu/categories/:categoryId', auth, controller.deleteCategory.bind(controller));
router.put('/menu/categories/:categoryId', auth, controller.updateCategory.bind(controller));
router.put('/menu/dishes/:dishId', [auth, uploadDishPhoto.single("dish") as any], controller.updateDish.bind(controller));
router.post('/menu/categories/', auth, controller.createCategory.bind(controller));

router.get('/orders/', auth, controller.getOrders.bind(controller));

router.get('/restaurant-info', auth, controller.getRestaurantInfo.bind(controller));
router.put('/restaurant-info', auth, controller.updateRestaurantInfo.bind(controller));
export default router;