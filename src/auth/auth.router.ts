import express from 'express';
import { authController } from './auth.controller';
import expressAsyncHandler from 'express-async-handler';
import { isConnected, sessionContributor } from './auth.middleware';

export const authRouter = express.Router();

authRouter.get(
    '/login',
    expressAsyncHandler(authController.loginForm),
    sessionContributor
);

authRouter.post(
    '/login',
    express.urlencoded({ extended: true }),
    expressAsyncHandler(authController.login),
    sessionContributor
);

authRouter.get(
    '/logout',
    isConnected,
    expressAsyncHandler(authController.logout),
    sessionContributor
);