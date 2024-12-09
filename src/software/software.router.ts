import express from 'express';
import { softwareController } from './software.controller';
import expressAsyncHandler from 'express-async-handler';
import { query } from 'express-validator/lib/middlewares/validation-chain-builders';

export const softwareRouter = express.Router();

softwareRouter.get(
    '/', 
    express.urlencoded({ extended: true }),
    query('lang').optional().isInt({min: 1}),
    query('search').optional().isString().isLength({min: 3}),
    expressAsyncHandler(softwareController.list)
);

