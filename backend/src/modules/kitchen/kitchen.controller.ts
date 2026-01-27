import {Request, Response} from "express";

import KitchenService from "./kitchen.service";

export default class KitchenController {
    private service = new KitchenService();

    async getOrdersToPrepare(req: Request, res: Response) {
        try { 
            const itemsToPrepare = await this.service.getPreparingItems();
            console.log("orders: ", itemsToPrepare);

            const ordersToPrepare = await Promise.all(
                itemsToPrepare.map(async (item) => {
                const dish = await this.service.getDishById(item.dishId.toString());
                const booking = await this.service.getBookingById(item.bookingId.toString());
                const table = await this.service.getTableById(booking.tableId.toString());
                return {
                    id: item.id,
                    dishName: dish.name,
                    tableName: table.name,
                    quantity: item.quantity,
                    status: item.status,
                    preparationTime: dish.prepTimeMinutes,
                    orderedAt: item.createdAt.toISOString(),
                }
            })
            )

            console.log("orders: ", ordersToPrepare);

            res.status(200).json({orders: ordersToPrepare});
            
        } catch(err: any) {
            console.error(err);
            res.status(500).json({message: err.message ?? "Internal server error" })
        }
    }
}