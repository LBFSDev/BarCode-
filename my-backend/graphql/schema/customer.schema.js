import { gql } from "graphql-tag";
import { CustomerType } from '../types/CustomerType.js';

export const customerSchema = gql`
  ${CustomerType}

type Query {
  getCustomers: [Customer!]!
  getCustomer(id: ID!): Customer
}

type Mutation {
  createCustomer(name: String!, phone: String, email: String, membership: Membership, discount: Float): Customer!
  updateCustomer(id: ID!, name: String, phone: String, email: String, membership: Membership, discount: Float): Customer!
}
`;