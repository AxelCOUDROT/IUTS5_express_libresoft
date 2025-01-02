import { pipeline } from "stream";
import { mongodb } from "../services/mongo";
import { Software } from "./software";
                        
class SoftwareRepository {
    public async find(limit: number, page: number, search: string): Promise<any> {
        const software = mongodb.collection<Software>('software');
        let pipeline : any = [
            
            {
                $facet: {
                    nbDoc: [
                        {
                            $count: 'count'
                        }
                    ],
                    softwares: [
                        { 
                            $project: { 
                                    _id: 0,
                                    id: 1, 
                                    name: 1, 
                                    external_resources: 1, 
                                    description: 1,
                                    url: 1,
                                    usersCount: { $cond: { if: { $isArray: "$users" }, then: { $size: "$users" }, else: "NA"} }
                            }
                        },
                        {
                            $skip: (page-1)*limit
                        },
                        {
                            $limit: limit
                        }
                    ]
                }
            }
        ];
        if (search !== ''){
            let temp = pipeline;
            pipeline = [
                {
                    $match: {
                        $or: [
                            {
                                name: {
                                    $regex: new RegExp(search, "i")
                                } 
                            },
                            {
                                description: {
                                    $regex: new RegExp(search, "i")
                                } 
                            }
                        ]
                    }
                }
            ].concat(temp)
        }
        let softwares = software.aggregate<Software>(pipeline).toArray();
        
        let software_list = await softwares;
        return software_list;
    }

    public async findById(id: number): Promise<Software|null>{
        const softwares = mongodb.collection<Software>('software');
        const software = await softwares.findOne<Software>(
            {
                id
            },
            {
                projection: {
                    _id: 0,
                    id: 1,
                    name: 1,
                    description: 1,
                    external_resources: 1
                }
            }
        );
        return software;
    }

    public async update(id: number, updateData: any): Promise<void> {
        const softwares = mongodb.collection<Software>('software');
        const result = await softwares.updateOne(
            { id },
            {
                $set: {
                    description: updateData.description,
                    "external_resources.website": updateData.website,
                    "external_resources.wikipedia.url": updateData.wikipedia,
                    "external_resources.framalibre.url": updateData.framalibre,
                    "external_resources.sill.url": updateData.sill,
                }
            }
        )
    }

}

export const softwareRepository = new SoftwareRepository();