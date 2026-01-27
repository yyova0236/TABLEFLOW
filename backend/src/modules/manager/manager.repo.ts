import { StaffModel } from "@/db";
import mongoose from 'mongoose';
import {InvalideIdError} from "@/utils/errors";

export class ManagerRepo {
    async getAllStaff() {
        const rows = await StaffModel.find().exec();
        const result = rows.map(r => r.toObject());
        return result;
    }

    async deleteOneStaff(id: string) {
        try {
        await StaffModel.findByIdAndDelete(id).exec();
        } catch (err) {
            if (err instanceof mongoose.Error.CastError) {
                throw new InvalideIdError('Invalid staff id');
            }
            throw err;
        }
    }
}