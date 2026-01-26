import { StaffRole } from "@/db/enums";
import { ManagerRepo } from "./manager.repo";

export class ManagerService {
    private repo = new ManagerRepo();

    async getStaff() {
        const allStaff = await this.repo.getAllStaff();
        return allStaff.filter((sd: any) => sd.role === StaffRole.kitchen || sd.role === StaffRole.waiter);
    }
}