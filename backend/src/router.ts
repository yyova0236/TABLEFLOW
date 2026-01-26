import { Router, Request, Response } from 'express';

// routers
import {menuRouter} from "@/modules/menu";
import {guestRouter} from "@/modules/guest";
import {waiterRouter} from '@/modules/waiter';
import {authRouter} from "@/modules/auth";
import {kitchenRouter} from "@/modules/kitchen";
import {restaurantRouter} from "@/modules/restaurant";
import {managerRouter} from './modules/manager';

// main router
const router = Router();

router.use("/auth", authRouter);
router.use("/menu", menuRouter);
router.use("/guest", guestRouter);
router.use("/waiter", waiterRouter);
router.use("/kitchen", kitchenRouter);
router.use("/restaurant", restaurantRouter);
router.use("/manager", managerRouter);

/* Server test. */
router.get('/', (req: Request, res: Response) => {
  res.send('index');
});

// routes

export default router;