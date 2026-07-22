import "dotenv/config";
import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { prismaClient } from "./lib/db.js";

async function init() {
    const app = express()
    const PORT = Number(process.env.PORT) || 3030;

    app.use(express.json());

    //create graphql server
    const gqlserver = new ApolloServer({
        typeDefs:  `
            type Query {
                hello: String
                say(name: String): String
            }
            type Mutation {
                createUser(firstName: String!, lastName: String!, email: String!, password: String!): Boolean
            }
        `,
        resolvers: {
          Query: {
            hello: () => `Hey there. I am a graphql server`,
            say: (_: unknown, { name }: { name: string }) => { 
                return `Hey ${name}, How are you?`;
           },
          },
          Mutation : {
            createUser: async(
                __, 
                { 
                  firstName, 
                  lastName, 
                  email, 
                  password, 
                }: {
                  firstName: string; 
                  lastName: string; 
                  email: string; 
                  password: string;
                }
            ) => {
                await prismaClient.user.create({
                    data: {
                        firstName,
                        lastName,
                        email,
                        password,
                        salt: "random_salt",
                    },
                });
                return true;
            },
          },
        },
    });
    
    //start the gql server
    await gqlserver.start();
    
    app.get("/", (req, res) => {
        res.json({ message: "Server is up and running" });
    });
    
    app.use("/graphql", expressMiddleware(gqlserver));

    app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));
}

init();