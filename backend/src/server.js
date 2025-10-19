

const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');
const { connect } = require('./mongo');
require('dotenv').config();

async function startServer() {
  try {
    // connect to MongoDB
    const { db } = await connect();

    // create Apollo GraphQL server
    const server = new ApolloServer({
      typeDefs,
      resolvers,
    });

    // start server
    const { url } = await startStandaloneServer(server, {
      listen: { port: 4000 },
      context: async () => ({ db }), // give db access to resolvers
    });

    console.log(` Server ready at ${url}`);
  } catch (err) {
    console.error(" Error starting server:", err);
  }
}

// Run the server
startServer();
