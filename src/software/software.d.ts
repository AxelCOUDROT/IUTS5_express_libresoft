import { ObjectId } from "mongodb";

export interface Software {
    id: number;
    name: string;
    external_resources: Object;
    description: string;
    url: string;
    users: SoftwareUser[];
    lastModified?: Date;
    lastContributorId?: ObjectId;
}

enum Type {
    'Administration',
    'Association',
    'Company',
    'Person'
}

export interface SoftwareUser {
    id: number;
    name: string;
    url: string;
    type: Type;
}