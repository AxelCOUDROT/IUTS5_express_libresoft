import { Request, Response, NextFunction } from "express";
import { softwareRepository } from "./software.repository";

class SoftwareController {
    public async list(req: Request, res: Response, next: NextFunction): Promise<void> {
        const softwares = await softwareRepository.find(8);
        res.render('software/software_list', {softwares});
    }
}

export const softwareController = new SoftwareController();