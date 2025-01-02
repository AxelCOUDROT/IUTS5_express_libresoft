import { Request, Response, NextFunction } from 'express';

export function sessionContributor(req: Request, res: Response, next: NextFunction): void {
    res.locals.contributor = req.session.contributor;
    next();
}

export function isConnected(req: Request, res: Response, next: NextFunction): void {
    if (undefined!= req.session.contributor){ // Ceci n'est pas sécurisé à 100% il faudrait tester son type et son appartenance à la bd
        next();
    }
    else{
        res.redirect('/login');
    }
}