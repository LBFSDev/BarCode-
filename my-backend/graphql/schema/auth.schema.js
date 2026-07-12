import { gql } from "graphql-tag";
import { UserType } from '../types/UserType.js';

export const authSchema = gql`
  ${UserType}

type Query {
  getRoles: [String!]!
  getUsers: [User!]!
  getUser(id: ID!): User
}

type Mutation {
  createUser(username: String!, email: String!, password_hash: String!, role: Role!): User!
}
`;




