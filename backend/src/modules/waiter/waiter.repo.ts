import { BookingModel, StaffModel } from "@/db";
import { BookingStatus } from "@/db/enums";
import { UserDoesNotExistError } from "@/utils/errors";
import { User } from "./waiter.types";
import { Booking } from "@/types";

export class WaiterRepo {
    async findStaffById(id: string): Promise<User> {
        const row = await StaffModel.findById(id).exec();
        if (!row) throw new UserDoesNotExistError();
        const result = row.toObject();
        return {
            name: result.name,
            email: result.email,
            role: result.role,
            photoUrl: result.photoUrl,
            isWorking: result.isWorking,
            createdAt: result.createdAt.toISOString()
        };
    }

    async startWork(id: string): Promise<void> {
        const result = await StaffModel.updateOne({_id: id}, {isWorking: true});
        if (result.modifiedCount === 0) {
            console.error(`Failed to start work for staff with id ${id}`);
            throw new Error("Internal server error");
        }
    }

    async finishWork(id: string): Promise<void> {
        const result = await StaffModel.updateOne({_id: id}, {isWorking: false});
        if (result.modifiedCount === 0) {
            console.error(`Failed to finish work for staff with id ${id}`);
            throw new Error("Internal server error");
        }
    }

    async getOpenTablesByWaiter(id: string): Promise<Booking[]> {
        const result = await BookingModel.find({staffId: id, status: { $in: [BookingStatus.accepted, BookingStatus.inProgress] }});
        return result.map(r => ({
            staffId: id,
            id: r._id.toString(),
            tableId: r.tableId.toString(),
            bookingCode: r.bookingCode,
            guestName: r.guestName,
            guestCount: r.guestCount,
            guestEmail: r.guestEmail,
            start: r.start,
            end: r.end,
            status: r.status,
            createdAt: r.createdAt
        }));
    }
}