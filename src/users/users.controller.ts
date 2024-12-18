import { Request, Response, NextFunction } from "express";
import { usersRepository } from "./users.repository";

class UsersController {
    public async list(req: Request, res: Response, next: NextFunction): Promise<void> {
        let options = undefined;
        if (req.params['id']){
            const software = await usersRepository.getSoftwareUsers(Number(req.params['id']))
            options = {users: software.users, name: software.name};
        }
        else {
            const users = await usersRepository.getAllSoftwareUsers();
            options = {users: users, name: ''};
        }
        res.render('users/software_users_list', options);
    }
}

export const usersController = new UsersController();