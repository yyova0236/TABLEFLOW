import { Router, Request, Response } from 'express';

// routers
import {menuRouter} from "@/modules/menu";
import {guestRouter} from "@/modules/guest";
import {waiterRouter} from '@/modules/waiter';
import {authRouter} from "@/modules/auth";
import {restaurantRouter} from "@/modules/restaurant";
import {managerOrdersRouter} from "@/modules/manager";

// main router
const router = Router();

router.use("/auth", authRouter);
router.use("/menu", menuRouter);
router.use("/guest", guestRouter);
router.use("/waiter", waiterRouter);
router.use("/restaurant", restaurantRouter);
router.use("/manager/orders", managerOrdersRouter);

/* Server test. */
router.get('/', (req: Request, res: Response) => {
  res.send('index');
});

// routes

export default router;