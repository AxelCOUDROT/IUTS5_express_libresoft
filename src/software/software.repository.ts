import { pipeline } from "stream";
import { mongodb } from "../services/mongo";
import { Software } from "./software";
import { Contributor } from "../auth/auth";
import { ObjectId } from "mongodb";
import { contributorCollection } from "../auth/auth.collection";
                        
class SoftwareRepository {
    public async find(limit: number, page: number, search: string): Promise<any> {
        const software = mongodb.collection<Software>('software');
        const contributors = mongodb.collection<Contributor>('contributors');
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
                                    lastModified: 1,
                                    lastContributorId: 1,
                                    usersCount: { $cond: { if: { $isArray: "$users" }, then: { $size: "$users" }, else: "NA"} }
                            }
                        },
                        {
                            $skip: (page-1)*limit
                        },
                        {
                            $limit: limit
                        },
                        {
                            $set: {
                                lastContributorId: { $toObjectId: "$lastContributorId" }
                            }
                        },
                        {
                            $lookup:
                                {
                                    from: 'contributors',
                                    localField: 'lastContributorId',
                                    foreignField: '_id',
                                    as: 'contributor'
                                }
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

    public async update(id: number, updateData: any, contributor: Contributor): Promise<void> {
        const softwares = mongodb.collection<Software>('software');
        let set: any = 
            {$set:{
                description: updateData.description,
                "external_resources.website": updateData.website,
                lastModified: new Date(),
                lastContributorId: contributor._id
            }};
        let unset: any = {$unset:[]};
        if (updateData.wikipedia){
            set.$set["external_resources.wikipedia.url"] = updateData.wikipedia;
        }
        else{
            unset.$unset.push("external_resources.wikipedia");
        }
        if (updateData.framalibre){
            set.$set["external_resources.framalibre.url"] = updateData.framalibre;
        }
        else{
            unset.$unset.push("external_resources.framalibre");
        }
        if (updateData.sill){
            set.$set["external_resources.sill.url"] = updateData.sill;
        }
        else{
            unset.$unset.push("external_resources.sill");
        }
        console.log([set,unset]);
        const result = await softwares.updateOne(
            { id },
            [set,unset]
        )
    }

}

export const softwareRepository = new SoftwareRepository();