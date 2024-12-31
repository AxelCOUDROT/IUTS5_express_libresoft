import { pipeline } from "stream";
import { mongodb } from "../services/mongo";
import { Software, SoftwareUser } from "../software/software";
import { valkey } from "../services/valkey";
                        
class UsersRepository {
    public async getSoftwareUsers(softwareId: number): Promise<{users: SoftwareUser[], name: string}> {
        const redisKey = `softwareUsers:${softwareId}`;
        return valkey.get(redisKey).then( async (result) => {
            if (result === null) {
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
                result = software?`{"users":${JSON.stringify(software.users)},"name":"${software.name}"}`:`{"users":[],"name":""}`
                await valkey.set(redisKey,result);
                console.log(result)
            }
            return JSON.parse(result);
        });
    }

    public async getAllSoftwareUsers(): Promise<SoftwareUser[]> {
        const redisKey = `softwareUsers:ALL`;
        return valkey.get(redisKey).then( async (result) => {
            if (result === null) {
                const software = mongodb.collection<SoftwareUser>('software');
                const software_list = await software.distinct('users',{});
                result = software?JSON.stringify(software_list):`[]`
                await valkey.set(redisKey,result);
            }
            return JSON.parse(result);
        });
    }
}

export const usersRepository = new UsersRepository();

const temp = 
    {"users":
        [
            {"external_resources":{"website":""},"id":3728,"name":"École des Transmissions (ETRS)","type":"Administration","url":"https://comptoir-du-libre.org/fr/users/3728"}],"name":"AlmaLinux"};