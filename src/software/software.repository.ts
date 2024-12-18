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
}

export const softwareRepository = new SoftwareRepository();