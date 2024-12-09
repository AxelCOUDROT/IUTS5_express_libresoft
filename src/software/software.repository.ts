import { mongodb } from "../services/mongo";
import { Software } from "./software";
                        
class SoftwareRepository {
    public async find(limit: number, page: number): Promise<any> {
        const software = mongodb.collection<Software>('software');
        const pipeline = [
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
        let softwares = software.aggregate<Software>(pipeline).toArray();
        
        let software_list = await softwares;
        return software_list;
    }
}

export const softwareRepository = new SoftwareRepository();