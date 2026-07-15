import express from 'express'
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from "@apollo/server/express4";

async function init() {
    const app = express()
    const PORT = Number(process.env.PORT) || 4050;

    app.use(express.json());

    //create graphql server
    const gqlserver = new ApolloServer({
        typeDefs:  `
            type Query {
                hello: String
                say(name: String): String
            }
        `,
        resolvers: {
          Query: {
            hello: () => `Hey there. I am a graphql server`,
            say: (_: unknown, { name }: { name: String }) => { 
                return `Hey ${name}, How are you?`;
           },
          },
        },
    });
    
    //start the gql server
    await gqlserver.start();
    
    app.get("/", (req, res) => {
        res.json({ message: "Server is up and running" });
    });
    
    app.use("/graphql", express.json(), expressMiddleware(gqlserver));

    app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));
}

init();