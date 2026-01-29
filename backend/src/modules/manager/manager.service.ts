import bcrypt from "bcrypt";
import { ManagerRepo } from "./manager.repo";
import { generateRandomeCode } from "@/utils/generator";
import { CreateTableRequest, CreateUserRequest, CreateUserResponse, UpdateTableRequest, UpdateCategoryRequest, CreateCategoryRequest } from "./manager.types";
import { UserAlreadyExistsError } from "@/utils/errors";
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
                userName: data.email,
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

    async deleteTable(id: string) {
        return await this.repo.deleteOneTable(id);
    }

    async deleteCategory(id: string) {
        await this.repo.deleteOneCategory(id);
        const dishes = await this.repo.findDishesByCategory(id);
        for (const dish of dishes) {
            try { await this.deleteDish(dish.id); }
            catch (err) { console.log(err); }
        }
    }

    async deleteDish(id: string) {
        return await this.repo.deleteOneDish(id);
    }
}