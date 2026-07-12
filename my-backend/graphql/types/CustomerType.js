import { gql } from "graphql-tag";

export const CustomerType = gql`
enum Membership {
  Standard
  Gold
  Silver
}

type Customer {
  id: ID!
  name: String!
  phone: String
  email: String
  membership: Membership!
  discount: Float!
}
`;