import express from 'express';
import 'dotenv/config';
import { Request, Response, NextFunction } from "express";
import session from 'express-session';
import { softwareRouter } from './software/software.router';
import { usersRouter } from './users/users.router';

import 'dotenv/config';
import { authRouter } from './auth/auth.router';

const app = express();
const port = process.env.port;

app.use(session({
    secret: process.env.secret as string,
    saveUninitialized: false,
    resave: false
}));

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.use('/', softwareRouter);
app.use('/', authRouter);
app.use('/users', usersRouter);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(`ERREUR : ${err.message}`);
    res.render('error', { err });
});

app.listen(port, () => {
    console.log(`Serveur local démarré : http://localhost:${port}`);
});