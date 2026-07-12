import { gql } from "graphql-tag";
export const UserType = gql`
enum Role {
  Admin
  Manager
  Cashier
  Inventory_Staff
}

type User {
  id: ID!
  username: String!
  email: String!
  role: Role!
  createdAt: String!
}
`;