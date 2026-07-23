import { ApolloServer } from "@apollo/server";
import { User } from "./user/index.js";
import { mutations } from "./user/mutations.js";

async function createApolloGraphqlServer() {

const gqlserver = new ApolloServer({
        typeDefs:  `
            type Query {
                hello: String
            }
            type Mutation {
                ${User.mutations}
            }
        `,
        resolvers: {
          Query: {
            ...User.resolvers.queries,
          },
          Mutation: {
            ...User.resolvers.mutations,
          },
        },
    });
    
    //start the gql server
    await gqlserver.start();

    return gqlserver;
};

export default createApolloGraphqlServer;