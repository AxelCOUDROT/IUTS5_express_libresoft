import { Request, Response, NextFunction } from "express";
import { contributorRepository } from "./contributor.repository";
import { compareSync } from 'bcrypt';

class AuthController {
    public async loginForm(req: Request, res: Response, next: NextFunction): Promise<void> {
        res.render('auth/login');
    }

    public async login(req: Request, res: Response, next: NextFunction): Promise<void> {
        const contributor = await contributorRepository.findByName(req.body.name);
        if (!contributor){
            throw Error('Unkown contributor')
        }
        if (!compareSync(req.body.password, contributor.hashedPassword)){
            console.log('Password : ', contributor.hashedPassword)
            throw Error('Wrong credentials');
        }
        req.session.regenerate(function(err) {
            if (err !== undefined){
                throw Error('Session is not able to regenerate : '+err.message)
            }
            req.session.contributor = contributor;
            res.redirect('/');
        });
    }

    public async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
        req.session.destroy(function(err) {
            if (err !== undefined){
                throw Error('Session is not able to be destroy : '+err.message)
            }
          })
        res.redirect('/');
    }
}

export const authController = new AuthController();