import { Staff, StaffModel, Table, TableModel } from "@/db";
import mongoose from 'mongoose';
import {InvalideIdError, UserDoesNotExistError} from "@/utils/errors";
import { CreateTableRequest, CreateUserData, UpdateTableRequest } from "./manager.types";

export class ManagerRepo {
    async getAllStaff(): Promise<(Staff & { id: string })[]> {
        const rows = await StaffModel.find().exec();
        const result = rows.map(r => ({ ...r.toObject(), id: r._id.toString() }));
        return result;
    }

    async getAllTables(): Promise<(Table & {id: string})[]>{
        const rows = await TableModel.find().exec();
        const result = rows.map(r => ({ ...r.toObject(), id: r._id.toString() }));
        return result;
    }

    async findOneStaff(id: string): Promise<Staff> {
        const row = await StaffModel.findById(id).exec();
        if (!row) throw new UserDoesNotExistError();
        const result = row.toObject();
        return result;
    }

    async findByEmail(email: string) {
        const rows = await StaffModel.find({email}).exec();
        const result = rows.map(r => r.toObject());
        return result;
    }

    async deleteOneStaff(id: string): Promise<void> {
        try {
            await StaffModel.findByIdAndDelete(id).exec();
        } catch (err) {
            if (err instanceof mongoose.Error.CastError) 
                throw new InvalideIdError('Invalid staff id');
            throw err;
        }
    }

    async deleteOneTable(id: string) {
        try {
            await TableModel.findByIdAndDelete(id).exec();
        } catch (err) {
            if (err instanceof mongoose.Error.CastError) 
                throw new InvalideIdError('Invalid table id');
            throw err;
        }
    }

    async createStaff(data: CreateUserData): Promise<string> {
        const staff = await StaffModel.create(data);
        return staff._id.toString();
    }

    async createTable(data: CreateTableRequest): Promise<string> {
        const table = await TableModel.create(data);
        return table._id.toString();
    }

    async updateTable(data: UpdateTableRequest) {
        const update: Partial<{ name: string; seats: number; label: string }> = {};

        if (data.name !== undefined) update.name = data.name;
        if (data.seats !== undefined) update.seats = data.seats;
        if (data.label !== undefined) update.label = data.label;

        const table = await TableModel.findByIdAndUpdate(data.id, update, { new: true });
        return table;
    }
}