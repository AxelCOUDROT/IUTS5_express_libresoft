import { Request, Response, NextFunction } from "express";
import { usersRepository } from "./users.repository";

class UsersController {
    public async list(req: Request, res: Response, next: NextFunction): Promise<void> {
        const software = await usersRepository.getSoftwareUsers(4)
        const options = {users: software.users, name: software.name};
        res.render('users/software_users_list', options);
    }
}

export const usersController = new UsersController();