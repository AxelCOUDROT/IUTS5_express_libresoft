import { pipeline } from "stream";
import { mongodb } from "../services/mongo";
import { Software, SoftwareUser } from "../software/software";
                        
class UsersRepository {
    public async getSoftwareUsers(softwareId: number): Promise<{users: SoftwareUser[], name: string}> {
        const software = mongodb.collection<Software>('software');
        const software_list = await software.find<Software>({},
            {
                projection: {
                    name: 1,
                    users: 1
                }
            }
        ).toArray();
        return {users: software_list[0].users, name: software_list[0].name};
    }
}

export const usersRepository = new UsersRepository();