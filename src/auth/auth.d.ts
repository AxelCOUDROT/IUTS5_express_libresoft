import { ObjectId } from "mongodb";

export interface Contributor {
    name: string;
    hashedPassword: string;
    _id?: ObjectId;
}

declare module "express-session" {
    interface SessionData {
        contributor:Contributor
    }
}