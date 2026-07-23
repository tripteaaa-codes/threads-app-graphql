import "dotenv/config";
import express from "express";
import { expressMiddleware } from "@apollo/server/express4";
import createApolloGraphqlServer from "./graphql/index.js";
import { prismaClient } from "./lib/db.js";

async function init() {
    const app = express()
    const PORT = Number(process.env.PORT) || 3030;

    app.use(express.json());
    
    app.get("/", (req, res) => {
        res.json({ message: "Server is up and running" });
    });
    
    app.use("/graphql", expressMiddleware(await createApolloGraphqlServer()));

    app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));
}

init();