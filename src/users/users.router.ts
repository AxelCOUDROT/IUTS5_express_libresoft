import express from 'express';
import { usersController } from './users.controller';
import expressAsyncHandler from 'express-async-handler';
import { sessionContributor } from '../auth/auth.middleware';

export const usersRouter = express.Router();

usersRouter.get(
    '/:id?',
    sessionContributor,
    expressAsyncHandler(usersController.list)
);

