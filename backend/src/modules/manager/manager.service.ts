import bcrypt from "bcrypt";
import { ManagerRepo } from "./manager.repo";
import { generateRandomeCode } from "@/utils/generator";
import { CreateTableRequest, CreateUserRequest, CreateUserResponse, UpdateTableRequest, UpdateCategoryRequest, CreateCategoryRequest, UpdateDishRequest, UpdateDishData } from "./manager.types";
import { UserAlreadyExistsError, ResourceIsBusyError, InvalideIdError } from "@/utils/errors";
import {MailerController} from "@/modules/mailer";

export class ManagerService {
    private repo = new ManagerRepo();
    private mailer = new MailerController();

    async getStaff() {
        return await this.repo.getAllStaff();
    }

    async deleteStaff(id: string) {
        return await this.repo.deleteOneStaff(id);
    }

    async createStaff(myId: string, data: CreateUserRequest): Promise<CreateUserResponse> {
        // check unique email & role pair
        const emailUsers = await this.repo.findByEmail(data.email);

    if (emailUsers.some(u => u.role === data.role)) throw new UserAlreadyExistsError();
        // create password
        const password = generateRandomeCode(12);
        const passwordHash = await bcrypt.hash(password, 10);

        // create user
        const id = await this.repo.createStaff({...data, passwordHash});
        const myUser = await this.repo.findOneStaff(myId);
        // send email to user and manager
        try {
            await this.mailer.sendUserCreationManagerEmail({
                managerName: myUser.name, 
                managerEmail: myUser.email, 
                userEmail: data.email,
                userName: data.name,
                userRole: data.role
            });
            await this.mailer.sendUserCreationUserEmail({
                userName: data.name,
                userEmail: data.email,
                userRole: data.role,
                userPassword: password,
            });
        } catch (err){
            console.log("email sending failed (user creation): ", err);
        }

        // return user
        return {...data, id, isWorking: false};
    }

    async getTables() {
        return await this.repo.getAllTables();
    }

    async createTable(data: CreateTableRequest) {
        const id = await this.repo.createTable(data);
        return {...data, id};
    }

    async createCategory(data: CreateCategoryRequest) {
        const id = await this.repo.createCategory(data);
        return {...data, id};
    }

    async updateTable(data: UpdateTableRequest) {
        return await this.repo.updateTable(data);
    }

    async updateCategory(data: UpdateCategoryRequest) {
        return await this.repo.updateCategory(data);
    }

    async updateDish(data: UpdateDishRequest) {
        const inUse = await this.repo.isDishInOrderItems(data.id);
        if (inUse) throw new ResourceIsBusyError("Dish has been ordered and can not be updated right now");
        const { tags, category, ...dishData } = data;
        const typedDishData = dishData as Partial<UpdateDishData>;

        // category
        if (category) {
            const categoryObj = await this.repo.findCategoryByName(category);
            if (!categoryObj) throw new InvalideIdError("Such category does not exist");
            typedDishData.categoryId = categoryObj.id;
        }
        
        // tags
        if (data.tags !== undefined && data.tags.length > 0) {
            const normalizedTags = Array.from(new Set(data.tags.map(tag => tag.trim().toLowerCase()).filter(tag => tag.length > 0)));
            const existingTags = await this.repo.findTagsByNames(normalizedTags);
            const tagIds: string[] = [];

            for (const tagName of normalizedTags) {
                const existing = existingTags.find(t => t.name === tagName);
                tagIds.push(existing? existing.id:  await this.repo.createTag(tagName));
            }

            await this.repo.deleteAllTagsForDish(dishData.id);
            if (tagIds.length > 0) await this.repo.createTagsForDish(dishData.id, tagIds);
        }

        return await this.repo.updateDish({...typedDishData, id: dishData.id});
    }

    async deleteTable(id: string) {
        return await this.repo.deleteOneTable(id);
    }

    async deleteCategory(id: string) {
        const dishes = await this.repo.findDishesByCategory(id);
        for (const dish of dishes) {
            const inUse = await this.repo.isDishInOrderItems(dish.id);
            if (inUse) throw new ResourceIsBusyError(`Dish ${dish.name} is in orders and cannot be deleted`);
        }

        const dishIds = dishes.map(d => d.id);
        await this.repo.deleteManyDishes(dishIds);

        await this.repo.deleteOneCategory(id);
    }


    async deleteDish(id: string) {
        const inUse = await this.repo.isDishInOrderItems(id);
        if (inUse) throw new ResourceIsBusyError("Dish has been ordered and can not be deleted right now");
        return await this.repo.deleteOneDish(id);
    }
}