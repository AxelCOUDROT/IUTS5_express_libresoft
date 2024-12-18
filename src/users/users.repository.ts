import { pipeline } from "stream";
import { mongodb } from "../services/mongo";
import { Software, SoftwareUser } from "../software/software";
                        
class UsersRepository {
    public async getSoftwareUsers(softwareId: number): Promise<{users: SoftwareUser[], name: string}> {
        const softwares = mongodb.collection<Software>('software');
        const software = await softwares.findOne<Software>({
            id: softwareId
        },
            {
                projection: {
                    name: 1,
                    users: 1
                }
            }
        );
        
        return software?{users: software.users, name: software.name}:{users: [], name: ''};
    }

    public async getAllSoftwareUsers(): Promise<SoftwareUser[]> {
        const software = mongodb.collection<SoftwareUser>('software');
        const software_list = await software.distinct('users',{});
        return software_list;
    }
}

export const usersRepository = new UsersRepository();