import { Request, Response, NextFunction } from "express";
import { softwareRepository } from "./software.repository";
import { validationResult } from "express-validator/lib/validation-result";
import { constrainedMemory } from "process";

class SoftwareController {
    public async list(req: Request, res: Response, next: NextFunction): Promise<void> {
        const result = validationResult(req);
        if (! result.isEmpty()) {
            throw new Error("wrong page parameter");
        }
        
        const page = req.query.page ? Number(req.query.page) : 1;
        const softwares = await softwareRepository.find(8,page);
        const options = {softwares: softwares[0].softwares, nbDoc: softwares[0].nbDoc[0].count, page};
        if (options.softwares.length === 0){
            throw new Error('wrong page parameter');
        }
        res.render('software/software_list', options);
    }
}

export const softwareController = new SoftwareController();