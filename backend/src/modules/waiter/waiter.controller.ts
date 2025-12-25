import { Request, Response } from "express";
import { WaiterService } from "./waiter.service";
import { AlreadyFinishedWorkingError, AlreadyWorkingError, HasOpenTablesError, UserDoesNotExistError } from "@/utils/errors";
import { error } from "console";

export class WaiterController {
    private service = new WaiterService();

    async getProfile(req: Request, res: Response): Promise<Response> {
        try {
            const id = req.user?.id;
            if (!id) return res.status(401).json({message: "Authentication is required to access this resource"});
            const profile = await this.service.getProfile(id);
            return res.status(200).json({...profile});
        } catch (err) {
            console.error(err);
            if (err instanceof UserDoesNotExistError)
                return res.status(400).json({message: err.message});
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async startWork(req: Request, res: Response): Promise<Response> {
        try {
            const id = req.user?.id;
            if (!id) return res.status(401).json({message: "Authentication is required to access this resource"});
            await this.service.startWork(id);
            return res.status(200).json({message: "Work shift started"});
        } catch (err) {
            console.error(err);
            if (err instanceof UserDoesNotExistError ||
                err instanceof AlreadyWorkingError
            )
                return res.status(400).json({message: err.message});
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }

    async finishWork(req: Request, res: Response): Promise<Response> {
        try {
            const id = req.user?.id;
            if (!id) return res.status(401).json({message: "Authentication is required to access this resource"});
            await this.service.finishWork(id);
            return res.status(200).json({message: "Work shift finished"})
        } catch (err) {
            console.error(err);
            if (err instanceof UserDoesNotExistError ||
                err instanceof AlreadyFinishedWorkingError ||
                err instanceof HasOpenTablesError
            )
                return res.status(400).json({message: err.message});
            const message = err instanceof Error ? err.message : 'Unknown error';
            return res.status(500).json({message});
        }
    }
}