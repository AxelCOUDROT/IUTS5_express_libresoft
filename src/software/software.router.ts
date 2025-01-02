import express from 'express';
import { softwareController } from './software.controller';
import expressAsyncHandler from 'express-async-handler';
import { query } from 'express-validator/lib/middlewares/validation-chain-builders';
import { isConnected, sessionContributor } from '../auth/auth.middleware';

export const softwareRouter = express.Router();

softwareRouter.get(
    '/',
    sessionContributor,
    express.urlencoded({ extended: true }),
    query('lang').optional().isInt({min: 1}),
    query('search').optional().isString(),
    expressAsyncHandler(softwareController.list)
);

softwareRouter.get(
    '/edit/:id',
    sessionContributor,
    isConnected, 
    express.urlencoded({ extended: true }),
    expressAsyncHandler(softwareController.edit)
);

softwareRouter.post(
    '/edit/:id',
    sessionContributor, 
    isConnected,
    express.urlencoded({ extended: true }),
    expressAsyncHandler(softwareController.save_edit)
);



