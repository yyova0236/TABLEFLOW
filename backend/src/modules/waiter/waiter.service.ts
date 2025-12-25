import { WaiterRepo } from "./waiter.repo";
import { User } from "./waiter.types";
import {AlreadyFinishedWorkingError, AlreadyWorkingError, HasOpenTablesError, UserDoesNotExistError} from "@/utils/errors";

export class WaiterService {
    private repo = new WaiterRepo();

    async getProfile(id: string): Promise<User> {
        const existingRecord = await this.repo.findStaffById(id);
        if (!existingRecord) throw new UserDoesNotExistError();
        return existingRecord;
    }

    async startWork(id: string): Promise<void> {
        const existingRecord = await this.repo.findStaffById(id);
        if (!existingRecord) throw new UserDoesNotExistError();
        if (existingRecord.isWorking) throw new AlreadyWorkingError();
        await this.repo.startWork(id);
    }

    async finishWork(id: string): Promise<void> {
        const existingRecord = await this.repo.findStaffById(id);
        if (!existingRecord) throw new UserDoesNotExistError();
        if (!existingRecord.isWorking) throw new AlreadyFinishedWorkingError();

        const tables = await this.repo.getOpenTablesByWaiter(id);
        if (tables.length > 0) throw new HasOpenTablesError();
        await this.repo.finishWork(id);
    }
}