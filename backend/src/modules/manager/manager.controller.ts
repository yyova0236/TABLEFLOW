import { Request, Response } from "express";
import { ManagerService } from "./manager.service";
import { getServerAddress } from "@/utils";
import { UserAlreadyExistsError } from "@/utils/errors";

export class ManagerController {
    private service = new ManagerService();
    private address = getServerAddress();

    async getStaff(req: Request, res: Response) {
        try {
            const staffData = await this.service.getStaff();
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

    async deleteStaff(req: Request, res: Response) {
        try {
            const { staffId } = req.params;
            if (!staffId) return res.status(400).json({message: "Staff id is needed to delete staff member"});
            if (staffId === req.user?.id) return res.status(403).json({message: "You can not delete your own account"});
            await this.service.deleteStaff(staffId);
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
            const photoUrl = req.file?.filename ?? undefined;
            const id = req.user?.id;

            if (!id) return res.status(401).json({message: "Authorisation failed"});
            if (!name || !email || !role) return res.status(400).json({message: "User data is incomplete."});

            const staff = await this.service.createStaff(id, {name, email, role, ...(photoUrl ? { photoUrl } : {})});
            return res.status(200).json({staff});
        } catch (err) {
            console.log(err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            if (err instanceof UserAlreadyExistsError) return res.status(409).json({message});
            return res.status(500).json({message});
        }
    }
}