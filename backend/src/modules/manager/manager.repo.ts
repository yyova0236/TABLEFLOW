import { Dish, Dish_DishTagModel, DishModel, DishTagModel, IDish, MenuCategoryModel, OrderItemsModel, Staff, StaffModel, Table, TableModel } from "@/db";
import mongoose, {ClientSession} from 'mongoose';
import {InvalideIdError, UserDoesNotExistError, NotFoundError} from "@/utils/errors";
import { CreateCategoryRequest, CreateTableRequest, CreateUserData, UpdateCategoryRequest, UpdateDishData, UpdateTableRequest, Tag } from "./manager.types";
import { OrderItemStatus } from "@/db/enums";

export class ManagerRepo {

    async startSession() {
        return mongoose.startSession();
    }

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

    async findDishesByCategory(id: string, session?: ClientSession): Promise<(Dish & {id: string})[]> {
        const rows = await DishModel
            .find({ categoryId: id })
            .session(session ?? null)
            .lean()
            .exec();

        return rows.map(r => ({
            ...r,
            id: r._id.toString(),
        }));
    }

    async findCategoryByName(name: string) {
        const row = await MenuCategoryModel.findOne({name});
        if (!row) return;
        return {id: row._id.toString(), ...(row.toObject)};
    }

    async findTagsByNames(names: string[]): Promise<Tag[]> {
        const tags = await DishTagModel.find({ name: { $in: names } }).exec();
        return tags.map(t => ({
            ...t.toObject(),
            id: t._id.toString() 
        }))
    }

    async isDishInOrderItems(id: string): Promise<boolean> {
        const count = await OrderItemsModel.countDocuments({ dishId: id, status: OrderItemStatus.preparing });
        return count > 0;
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

    async deleteOneDish(id: string) {
        try {
            await DishModel.findByIdAndDelete(id).exec();
        } catch (err) {
            if (err instanceof mongoose.Error.CastError) 
                throw new InvalideIdError('Invalid dish id');
            throw err;
        }
    }

    async deleteManyDishes(dishIds: string[], session?: ClientSession) {
        if (!dishIds || dishIds.length === 0) return;
        await DishModel.deleteMany({ _id: { $in: dishIds } }).session(session || null);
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

    async deleteOneCategory(id: string, session?: ClientSession) {
        try {
            await MenuCategoryModel.findByIdAndDelete(id).session(session ?? null).exec();
        } catch (err) {
            if (err instanceof mongoose.Error.CastError) 
                throw new InvalideIdError('Invalid category id');
            throw err;
        }
    }

    async deleteAllTagsForDish(dishId: string){
        return await Dish_DishTagModel.deleteMany({dishId});
    }

    async createStaff(data: CreateUserData): Promise<string> {
        const staff = await StaffModel.create(data);
        return staff._id.toString();
    }

    async createTable(data: CreateTableRequest): Promise<string> {
        const table = await TableModel.create(data);
        return table._id.toString();
    }

    async createCategory(data: CreateCategoryRequest) {
        const category = await MenuCategoryModel.create(data);
        return category._id.toString();
    }

    async createTag(name: string): Promise<string> {
        const newTag = await DishTagModel.create({ name });
        return newTag._id.toString();
    }

    async createTagsForDish(dishId: string, tagIds: string[]): Promise<void> {
        if (!tagIds || tagIds.length === 0) return;

        const dishTags = tagIds.map(tagId => ({ dishId, tagId }));
        await Dish_DishTagModel.insertMany(dishTags);
    }

    async updateTable(data: UpdateTableRequest) {
        const update: Partial<{ name: string; seats: number; label: string }> = {};

        if (data.name !== undefined) update.name = data.name;
        if (data.seats !== undefined) update.seats = data.seats;
        if (data.label !== undefined) update.label = data.label;

        const table = await TableModel.findByIdAndUpdate(data.id, update, { new: true });
        return table;
    }

    async updateCategory(data: UpdateCategoryRequest) {
        const category = await MenuCategoryModel.findByIdAndUpdate(data.id, {name: data.name}, {new: true});
        return category;
    }

    async updateDish(data: UpdateDishData) {
        const update: Partial<UpdateDishData> = {};
        if (data.name !== undefined) update.name = data.name;
        if (data.price !== undefined) update.price = data.price;
        if (data.photoUrl !== undefined) update.photoUrl = data.photoUrl;
        if (data.categoryId !== undefined) update.categoryId = data.categoryId;
        if (data.description !== undefined) update.description = data.description;
        if (data.prepTimeMinutes !== undefined) update.prepTimeMinutes = data.prepTimeMinutes;

        const dish = await DishModel.findByIdAndUpdate(data.id, update, { new: true });
        return dish;
    }
}