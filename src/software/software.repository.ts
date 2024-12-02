import { mongodb } from "../services/mongo";
import { Software } from "./software";
                        
class SoftwareRepository {
    public async find(limit: number): Promise<Software[]> {
        const software = mongodb.collection<Software>('software');
        
        const query = { runtime: { $lt: 15 } };

        return software.find<Software>(query, 
            {
                sort: { title: 1 }, 
                projection: {
                    id: 1, 
                    name: 1, 
                    website: 1, 
                    description: 1
                }
            }
        ).limit(limit).toArray();
    }
}

export const softwareRepository = new SoftwareRepository();