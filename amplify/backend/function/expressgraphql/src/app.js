// Apollo Server v4 + Express GraphQL Lambda — Full Todo API
const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  UpdateCommand,
  DeleteCommand,
  GetCommand,
} = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');
const serverless = require('serverless-http');
const cors = require('cors');

const app = express();
app.use(cors());

const client = new DynamoDBClient({ region: process.env.REGION });
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.STORAGE_TODOTABLE_NAME;

// ── GraphQL schema ──────────────────────────────────────────────
const typeDefs = `#graphql
  type Todo {
    id: ID!
    name: String!
    description: String
    completed: Boolean!
  }
  type Query {
    getTodos: [Todo]
  }
  type Mutation {
    addTodo(name: String!, description: String): Todo
    toggleTodo(id: ID!): Todo
    deleteTodo(id: ID!): Todo
  }
`;

// ── Resolvers ───────────────────────────────────────────────────
const resolvers = {
  Query: {
    getTodos: async () => {
      const result = await docClient.send(
        new ScanCommand({ TableName: TABLE_NAME })
      );
      return result.Items || [];
    },
  },
  Mutation: {
    addTodo: async (_, { name, description }) => {
      const newTodo = {
        id: uuidv4(),
        name,
        description: description || '',
        completed: false,
      };
      await docClient.send(
        new PutCommand({ TableName: TABLE_NAME, Item: newTodo })
      );
      return newTodo;
    },

    toggleTodo: async (_, { id }) => {
      // First fetch the current state
      const getResult = await docClient.send(
        new GetCommand({ TableName: TABLE_NAME, Key: { id } })
      );
      const current = getResult.Item;
      if (!current) throw new Error('Todo not found');

      const result = await docClient.send(
        new UpdateCommand({
          TableName: TABLE_NAME,
          Key: { id },
          UpdateExpression: 'SET completed = :c',
          ExpressionAttributeValues: { ':c': !current.completed },
          ReturnValues: 'ALL_NEW',
        })
      );
      return result.Attributes;
    },

    deleteTodo: async (_, { id }) => {
      const getResult = await docClient.send(
        new GetCommand({ TableName: TABLE_NAME, Key: { id } })
      );
      const item = getResult.Item;
      if (!item) throw new Error('Todo not found');

      await docClient.send(
        new DeleteCommand({ TableName: TABLE_NAME, Key: { id } })
      );
      return item;
    },
  },
};

// ── Server bootstrap ────────────────────────────────────────────
const server = new ApolloServer({ typeDefs, resolvers });
app.use(require('body-parser').json());

let serverlessHandler;
async function setupHandler() {
  if (!serverlessHandler) {
    await server.start();
    app.use('/graphql', expressMiddleware(server));
    serverlessHandler = serverless(app);
  }
  return serverlessHandler;
}

module.exports.handler = async (event, context) => {
  const handler = await setupHandler();
  return handler(event, context);
};