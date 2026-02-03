import {Router} from "express";
import { WaiterController } from "./waiter.controller";
import { auth } from "@/middleware/auth";

const router = Router();
import { bookingRouter } from "@/modules/booking";

const controller = new WaiterController();

router.use("/bookings", bookingRouter);

router.get("/profile", auth, controller.getProfile.bind(controller));
router.post("/start-work", auth, controller.startWork.bind(controller));
router.post("/finish-work", auth, controller.finishWork.bind(controller));

export default router;