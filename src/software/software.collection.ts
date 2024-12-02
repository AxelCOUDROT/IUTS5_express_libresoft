import { mongodb } from "../services/mongo";
import { Software } from "./software";

export const softwareCollection = mongodb.collection<Software>('software');

