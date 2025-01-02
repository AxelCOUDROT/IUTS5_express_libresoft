import { MongoServerError } from "mongodb";
import { mongodb } from "../services/mongo";
import { Contributor } from "./auth";
import bcrypt from "bcrypt";

export const contributorCollection = mongodb.collection<Contributor>('contributors');

export async function seedContributors(): Promise<void>{
    await contributorCollection.deleteMany(); // delete all contributors
    let result = await contributorCollection.insertOne({
        name: 'coud0011',
        hashedPassword: bcrypt.hashSync('azerty',10),
    });
    result = await contributorCollection.insertOne({
        name: 'bob',
        hashedPassword: bcrypt.hashSync('qsdfgh',10),
    });
}

export class ContributorSchema {
    private static schema = {
        $jsonSchema: {
            bsonType: 'object',
            required: ['name', 'hashedPassword'],
            properties: {
                _id: {},
                name: {
                    bsonType: 'string',
                    description: "'name' is required and must be a string"
                },
                hashedPassword: {
                    bsonType: 'string',
                    description: "'hashedPassword' is required and must be a string"
                }
            }
        }
    };

    static async showInvalidDocuments(): Promise<void> {
        console.log((await contributorCollection.find({$nor : [ ContributorSchema.schema ]}).toArray()).map((s) => [s.name, s._id, s.hashedPassword]));
    }

    static async applyToCollection(): Promise<void> {
        await mongodb.command({
            collMod: 'contributor',
            validator: ContributorSchema.schema
        }); 
    }

    static async dumpFromCollection(): Promise<void> {
        const options = await contributorCollection.options();
        console.log('contributorSchema :');
        console.dir(options.validator, { depth: null });
    }
}