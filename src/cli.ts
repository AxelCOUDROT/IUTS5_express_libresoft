import { ContributorSchema, seedContributors } from "./auth/auth.collection";
import { SoftwareSchema } from "./software/software.collection";

let cmd = 'show-invalid-documents';

if (process.argv.length > 2)
    cmd = process.argv[2];

let promise = null;

switch (cmd) {
    default:
        promise = SoftwareSchema.showInvalidDocuments().then(ContributorSchema.showInvalidDocuments);
        break;
    case 'apply-software-schema':
        promise = SoftwareSchema.applyToCollection().then(SoftwareSchema.dumpFromCollection);
        break;
    case 'validate-document':
        promise = SoftwareSchema.insertTestDocument({
            name: 'Libresoft',
            url: 'http://localhost:7000',
            id: 1,
            description: "Acceleo est un générateur de code source de la fondation Eclipse permettant de mettre en œuvre l'approche MDA (Model driven architecture) pour réaliser des applications à partir de modèles basés sur EMF. Il s'agit d'une implémentation de la norme de l'Object Management Group (OMG) pour les transformations de modèle vers texte (M2T) Model to Text. (Source Wikipédia).",
            external_resources: {
                website: 'http://localhost:7000',
            },
            users: []
        });
        break;
    case 'apply-contributor-schema':
        promise = ContributorSchema.applyToCollection().then(ContributorSchema.dumpFromCollection);
        break;
    
    case 'seed-contributors':
        promise = seedContributors();
        break;
}

promise.then(() => process.exit());