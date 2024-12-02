import { mongodb } from "../services/mongo";
import { Software } from "./software";
                        
class SoftwareRepository {
    public async find(limit: number): Promise<Software[]> {
        const software = mongodb.collection<Software>('software');
        
        const softwares = await software.find<Software>({}, 
            { 
                projection: {
                    _id: 0,
                    id: 1, 
                    name: 1, 
                    external_resources: 1, 
                    description: 1,
                    url: 1,
                    users: 1
                }
            }
        ).limit(limit).toArray();
        return softwares;
    }
}

export const softwareRepository = new SoftwareRepository();