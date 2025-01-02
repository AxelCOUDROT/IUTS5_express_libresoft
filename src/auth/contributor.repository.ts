import { Contributor } from "./auth";
import { contributorCollection } from "./auth.collection";

class ContributorRepository {
    public findByName(name: string): Promise<Contributor|null> {
      return contributorCollection.findOne<Contributor>({name});
    }
}

export const contributorRepository = new ContributorRepository();