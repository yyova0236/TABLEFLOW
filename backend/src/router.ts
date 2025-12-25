import { Router, Request, Response } from 'express';

// routers
import {menuRouter} from "@/modules/menu";
import {guestRouter} from "@/modules/guest";
import { waiterRouter } from '@/modules/waiter';
import {restaurantRouter} from "@/modules/restaurant";

// main router
const router = Router();

router.use("/menu", menuRouter);
router.use("/guest", guestRouter);
router.use("/waiter", waiterRouter);
router.use("/restaurant", restaurantRouter);

/* Server test. */
router.get('/', (req: Request, res: Response) => {
  res.send('index');
});

// routes

export default router;