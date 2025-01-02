export interface Contributor {
    name: string;
    hashedPassword: string;
}

declare module "express-session" {
    interface SessionData {
        contributor:Contributor
    }
}