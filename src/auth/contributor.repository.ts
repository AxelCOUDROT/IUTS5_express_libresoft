import { valkey } from "../services/valkey";
import { Contributor } from "./auth";
import { contributorCollection } from "./auth.collection";

class ContributorRepository {
  public async findByName(name: string): Promise<Contributor> {
    const redisKey = `contributor:${name}`;
    let contributor = valkey.get(redisKey).then( async (result) => {
      let contributor:any={
        name,
        hashedPassword:'',
        _id: undefined
      };
      if (result === null) {
        contributor = await contributorCollection.findOne<Contributor>({name});
        result = contributor ? JSON.stringify({
          hashedPassword: contributor.hashedPassword,
          _id: contributor._id
        }) : '{ "hashedPassword": null}';
        await valkey.set(redisKey,result);
      }
      else{
        const temp=JSON.parse(result);
        contributor._id=temp._id;
        contributor.hashedPassword=temp.hashedPassword
      }
      return contributor;
    });
    return contributor
  }
}

export const contributorRepository = new ContributorRepository();