import express from 'express';
import { usersController } from './users.controller';
import expressAsyncHandler from 'express-async-handler';

export const usersRouter = express.Router();

usersRouter.get(
    '/:id?',
    expressAsyncHandler(usersController.list)
);

