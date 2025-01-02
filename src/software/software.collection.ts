import { MongoServerError } from "mongodb";
import { mongodb } from "../services/mongo";
import { Software } from "./software";

export const softwareCollection = mongodb.collection<Software>('software');

export class SoftwareSchema {
    private static schema = {
        $jsonSchema: {
            bsonType: 'object',
            required: ['name', 'url', 'id', 'description', 'external_resources','users'],
            properties: {
                _id: {},
                name: {
                    bsonType: 'string',
                    description: "'name' is required and must be a string"
                },
                url: {
                    bsonType: 'string',
                    pattern: '^https?:\/\/.',
                    description: "'url' is required, must be a string and begin with 'http://' or 'https://'"
                },
                id: {
                    bsonType: 'number',
                    minimum: 1,
                    description: "'id' is required and must be a number"
                },
                description: {
                    bsonType: 'string',
                    description: "'description' is required and must be a string"
                },
                external_resources: {
                    bsonType: 'object',
                    required: ['website'],
                    properties: {
                        framalibre: {
                            bsonType: 'object',
                            required: ['url'],
                            properties: {
                                url: {
                                    bsonType: 'string',
                                    pattern: '^https?:\/\/.'
                                }
                            }
                        },
                        sill: {
                            bsonType: 'object',
                            required: ['url'],
                            properties: {
                                url: {
                                    bsonType: 'string',
                                    pattern: '^https?:\/\/.'
                                }
                            }
                        },
                        wikipedia: {
                            bsonType: 'object',
                            required: ['url'],
                            properties: {
                                url: {
                                    bsonType: 'string',
                                    pattern: '^https?:\/\/.'
                                }
                            }
                        },
                        website: {
                            bsonType: 'string',
                            pattern: '^https?:\/\/.',
                            description: "'external_resources/website' is required, must be a string and begin with 'http://' or 'https://'"
                        }
                    }
                },
                users: {
                    bsonType: 'array',
                    items: {
                        bsonType: 'object',
                        required: ['name','id','type','url'],
                        properties: {
                            name: {
                                bsonType: 'string',
                                description: "user 'name' is required and must be a string"
                            },
                            url: {
                                bsonType: 'string',
                                pattern: '^https?:\/\/.',
                                description: "user 'url' is required, must be a string and begin with 'http://' or 'https://'"
                            },
                            id: {
                                bsonType: 'number',
                                minimum: 1,
                                description: "user 'id' is required and must be a number"
                            },
                            type: {
                                bsonType: 'string',
                                description: "user 'type' is required and must be a string"
                            }
                        }
                    }
                }
            }
        }
    };

    static async showInvalidDocuments(): Promise<void> {
        console.log((await softwareCollection.find({$nor : [ SoftwareSchema.schema ]}).toArray()).map((s) => [s.name, s.id, s._id, s.description, s.external_resources, s.url, s.users]));
    }

    static async applyToCollection(): Promise<void> {
        await mongodb.command({
            collMod: 'software',
            validator: SoftwareSchema.schema
        }); 
    }

    static async dumpFromCollection(): Promise<void> {
        const options = await softwareCollection.options();
        console.log('softwareSchema :');
        console.dir(options.validator, { depth: null });
    }

    static async insertTestDocument(software: Software): Promise<void> {
        try {
            await softwareCollection.insertOne(software);
        }
        catch(err) {
            const error = err as MongoServerError;
            console.log(error.message);
            console.dir(error.errInfo?.details, {depth: null});
        }
    }
}