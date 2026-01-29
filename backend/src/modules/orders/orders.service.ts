import { OrderItemStatus } from "@/db/enums";
import OrdersRepo from "./orders.repo";

export default class KitchenService {
    private repo = new OrdersRepo();

    async getAllItems() {
        return await this.repo.getAllItems();
    }

    async getPreparingItems() {
        return await this.repo.getItemsByStatus(OrderItemStatus.preparing);
    }

    async getDishById(id: string) {
        return await this.repo.getDishById(id);
    }

    async getBookingById(id: string) {
        return await this.repo.getBookingById(id);
    }

    async getTableById(id: string) {
        return await this.repo.getTableById(id);
    }
}