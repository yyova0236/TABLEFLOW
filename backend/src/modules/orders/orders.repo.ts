import {OrderItemsModel, DishModel, BookingModel, TableModel} from "@/db";
import { OrderItemStatus } from "@/db/enums";

export default class OrdersRepo {
    async getAllItems() {
        const result = await OrderItemsModel.find().exec();
        return result.map((r) => {
            const o = r.toObject();
            return {
                ...o,
                id: o._id.toString(),
            }
        });
    }

    async getItemsByStatus(status: OrderItemStatus) {
        const result = await OrderItemsModel.find({status}).exec();
        return result.map((r) => {
            const o = r.toObject();
            return {
                ...o,
                id: o._id.toString(),
            }
        });
    }

    async getDishById(id: string) {
        const result = await DishModel.findById(id);
        if (!result) throw new Error("Dish can not be found");
        const obj = result.toObject();
        return {...obj, id: obj._id};
    }

    async getBookingById(id: string) {
        const result = await BookingModel.findById(id);
        if (!result) throw new Error("Booking can not be found");
        const obj = result.toObject();
        return {...obj, id: obj._id};
    }

    async getTableById(id: string) {
        const result = await TableModel.findById(id);
        if (!result) throw new Error("Table can not be found");
        const obj = result.toObject();
        return {...obj, id: obj._id};
    }
}