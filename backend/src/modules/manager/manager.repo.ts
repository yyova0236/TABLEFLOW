import { StaffModel } from "@/db";

export class ManagerRepo {
    async getAllStaff() {
        const rows = await StaffModel.find().exec();
        const result = rows.map(r => r.toObject());
        return result;
    }
}