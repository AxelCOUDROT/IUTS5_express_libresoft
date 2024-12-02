import { arrayBuffer } from "stream/consumers";

export interface Software {
    id: number;
    name: string;
    external_resources: Object;
    description: string;
    url: string;
    users: Array;
}