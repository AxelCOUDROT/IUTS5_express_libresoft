import { Request, Response, NextFunction } from "express";
import { softwareRepository } from "./software.repository";
import { validationResult } from "express-validator/lib/validation-result";
import { constrainedMemory } from "process";

class SoftwareController {
    public async list(req: Request, res: Response, next: NextFunction): Promise<void> {
        const result = validationResult(req);
        if (! result.isEmpty()) {
            console.log(result.array)
            throw new Error("wrong page or search parameter");
        }
        
        const page = req.query.page ? Number(req.query.page) : 1;
        const search = req.query.search ? String(req.query.search) : '';
        const softwares = await softwareRepository.find(8,page, search)
        console.log(softwares[0])
        if (softwares[0].softwares.length === 0){
            console.log(softwares)
            throw new Error('wrong page or search parameter');
        }
        const options = {softwares: softwares[0].softwares, nbDoc: softwares[0].nbDoc[0].count, page, search};
        res.render('software/software_list', options);
    }

    public async edit(req: Request, res: Response, next: NextFunction): Promise<void> {
        const software = await softwareRepository.findById(Number(req.params['id']))
        res.render('software/software_edit', {software});
    }

    public async save_edit(req: Request, res: Response, next: NextFunction): Promise<void> {
        if (req.session.contributor){
            await softwareRepository.update(Number(req.params['id']), req.body, req.session.contributor);
        }
        res.redirect('/');
    }
}

export const softwareController = new SoftwareController();