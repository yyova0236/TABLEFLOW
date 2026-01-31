import { Request, Response } from "express";
import { ManagerService } from "./manager.service";
import { OrdersService } from "@/modules/orders";
import { RestaurantService } from "@/modules/restaurant";
import { getServerAddress } from "@/utils";
import { InvalideIdError, ResourceIsBusyError, UserAlreadyExistsError } from "@/utils/errors";
import { rmSync } from "fs";

export class ManagerController {
    private managerService = new ManagerService();
    private ordersService = new OrdersService();
    private restaurantService = new RestaurantService();
    private address = getServerAddress();

    async getStaff(req: Request, res: Response) {
        try {
            const staffData = await this.managerService.getStaff();
            return res.status(200).json({staff: staffData.filter(sd => sd.id != req.user?.id)
                .map((sd: any) => {
                return {
                    id: sd.id?? sd._id,
                    name: sd.name,
                    email: sd.email,
                    role: sd.role,
                    photoUrl: sd.photoUrl? `${this.address}/uploads/avatars/${sd.photoUrl}`: sd.photoUrl,
                    isWorking: sd.isWorking, 
                }
            })})
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async getRestaurantInfo(req: Request, res: Response) {
        try {
            const info = await this.restaurantService.getRestaurantInfo();
            const openingHours = await this.restaurantService.getOpeningHours();
            return res.status(200).json({...info, openingHours});
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async getOrders(req: Request, res: Response) {
        try { 
            const items = await this.ordersService.getAllItems();

            const orders = await Promise.all(
                items.map(async (item) => {
                const dish = await this.ordersService.getDishById(item.dishId.toString());
                const booking = await this.ordersService.getBookingById(item.bookingId.toString());
                const table = await this.ordersService.getTableById(booking.tableId.toString());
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
            res.status(200).json({orders: orders});
            
        } catch(err: any) {
            console.error(err);
            res.status(500).json({message: err.message ?? "Internal server error" })
        }
    }

    async deleteStaff(req: Request, res: Response) {
        try {
            const { staffId } = req.params;
            if (!staffId) return res.status(400).json({message: "Staff id is needed to delete staff member"});
            if (staffId === req.user?.id) return res.status(403).json({message: "You can not delete your own account"});
            await this.managerService.deleteStaff(staffId);
            return res.status(200).json({message: "Staff memner succesfully deleted"});
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async createStaff(req: Request, res: Response) {
        try {
            const {name, email, role} = req.body;
            const photoUrl = (req as any).file?.filename ?? undefined;
            const id = req.user?.id;

            if (!id) return res.status(401).json({message: "Authorisation failed"});
            if (!name || !email || !role) return res.status(400).json({message: "User data is incomplete."});

            const staff = await this.managerService.createStaff(id, {name, email, role, ...(photoUrl ? { photoUrl } : {})});
            
            // map response with full photoUrl
            return res.status(200).json({
                staff: {
                    id: staff.id,
                    name: staff.name,
                    email: staff.email,
                    role: staff.role,
                    photoUrl: staff.photoUrl ? `${this.address}/uploads/avatars/${staff.photoUrl}` : staff.photoUrl,
                    isWorking: staff.isWorking
                }
            });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof UserAlreadyExistsError) return res.status(409).json({message});
            return res.status(500).json({message});
        }
    }

    async getTables(req: Request, res: Response) {
        try {
            const tables = await this.managerService.getTables();
            return res.status(200).json({tables});
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async createTable(req: Request, res: Response) {
        try {
            const {name, seats, label} = req.body;
            if (!name || !seats) 
                return res.status(400).json({ message: "Necessary data were not provided" });
            const table = await this.managerService.createTable({name, seats, label});
            return res.status(200).json({ table, message: "The new table has been created successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async createCategory(req: Request, res: Response) {
        try {
            const {name} = req.body;
            if (!name) return res.status(400).json({ message: "Necessary data were not provided" });
            const category = await this.managerService.createCategory({name});
            return res.status(200).json({ category, message: "The new category has been created successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async deleteTable(req: Request, res: Response) {
        try {
            const { tableId } = req.params;
            if (!tableId) return res.status(400).json({message: "Table id is needed to delete the table"});
            await this.managerService.deleteTable(tableId);
            return res.status(200).json({ message: "The table has been deleted successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof InvalideIdError) return res.status(400).json({message});
            return res.status(500).json({message});
        }
    }

    async deleteCategory(req: Request, res: Response) {
        try {
            const { categoryId } = req.params;
            if (!categoryId) return res.status(400).json({message: "Category id is needed to delete the category"});
            await this.managerService.deleteCategory(categoryId);
            return res.status(200).json({ message: "The category has been deleted successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof InvalideIdError) return res.status(400).json({message});
            if (err instanceof ResourceIsBusyError) return res.status(400).json({message});
            return res.status(500).json({message});
        }
    }

    async deleteDish(req: Request, res: Response) {
        try {
            const { dishId } = req.params;
            if (!dishId) return res.status(400).json({message: "Dish id is needed to delete the dish"});
            await this.managerService.deleteDish(dishId);
            return res.status(200).json({ message: "The dish has been deleted successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof InvalideIdError) return res.status(400).json({message});
            if (err instanceof ResourceIsBusyError) return res.status(400).json({message});
            return res.status(500).json({message});
        }
    }

    async updateTable(req: Request, res: Response) {
        try {
            const { tableId } = req.params;
            const {name, seats, label} = req.body;

            if (!tableId) return res.status(400).json({message: "Table id is needed to update the table"});
            const table = await this.managerService.updateTable({id: tableId, name, seats, label});
            return res.status(200).json({ table, message: "The table has been updated successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof InvalideIdError) return res.status(400).json({message});
            return res.status(500).json({message});
        }
    }

    async updateRestaurantInfo(req: Request, res: Response) {
        try {
            const {openingHours, ...restaurantData} = req.body;
            await this.restaurantService.updateRestaurantInfo(restaurantData);
            if (openingHours) await this.restaurantService.updateOpeningHours(openingHours);
            return res.status(200).json({message: "Restaurant info has been successfully updated"});
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async updateCategory(req: Request, res: Response) {
        try {
            const { categoryId } = req.params;
            const {name} = req.body;

            if (!categoryId) return res.status(400).json({message: "Category id is needed to update the category"});
            if (!name) return res.status(400).json({message: "Data to update must be specified"});
            
            const category = await this.managerService.updateCategory({id: categoryId, name});
            return res.status(200).json({ category, message: "The category has been updated successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof InvalideIdError) return res.status(400).json({message});
            return res.status(500).json({message});
        }
    }

    async updateDish(req: Request, res: Response) {
        try {
            const { dishId } = req.params;
            const data = req.body;

            if (!dishId) return res.status(400).json({message: "Dish id is needed to update the dish"});
            if (!data) return res.status(400).json({message: "Data to update must be specified"});

            const dish = await this.managerService.updateDish({id: dishId, ...data});
            return res.status(200).json({ dish, message: "The dish has been updated successfully!" });
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof InvalideIdError) return res.status(400).json({message});
            return res.status(500).json({message});
        }
    }
}