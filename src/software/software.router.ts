import express from 'express';
import { softwareController } from './software.controller';
import expressAsyncHandler from 'express-async-handler';

export const softwareRouter = express.Router();

softwareRouter.get(
    '/', 
    expressAsyncHandler(softwareController.list)
);

