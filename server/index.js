const express = require("express");
const cors = require("cors");
const { ApolloServer, gql } = require("apollo-server-express");

const {
  isFeatureEnabled,
  setFeatureFlag,
} = require("./mockOptimizely");

const typeDefs = gql`
  type Query {
    featureEnabled(userId: String!, featureKey: String!): Boolean
  }

  type Mutation {
    toggleFeature(featureKey: String!, value: Boolean!): Boolean
  }
`;

const resolvers = {
  Query: {
    featureEnabled: (_, { userId, featureKey }) => {
      return isFeatureEnabled(featureKey, userId);
    },
  },
  Mutation: {
    toggleFeature: (_, { featureKey, value }) => {
      return setFeatureFlag(featureKey, value);
    },
  },
};

async function start() {
  const app = express();
  app.use(cors());

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () =>
    console.log("🚀 Server ready at http://localhost:4000/graphql")
  );
}

start();
