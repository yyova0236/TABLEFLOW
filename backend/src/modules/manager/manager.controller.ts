import { Request, Response } from "express";
import { ManagerService } from "./manager.service";

export class ManagerController {
    private service = new ManagerService();

    async getStaff(req: Request, res: Response) {
        try {
            const staffData = await this.service.getStaff();
            return res.status(200).json({staff: staffData
                .map((sd: any) => {
                return {
                    id: sd.id?? sd._id,
                    name: sd.name,
                    email: sd.email,
                    role: sd.role,
                    photo: sd.photo,
                    isWorking: sd.isWorking, 
                }
            })})
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }
}