import { gql } from "graphql-tag";
export const InventoryItem = gql`


type InventoryItem {
  id: ID!
  quantity: Int!
  minimumStock: Int!
  updatedAt: String!
  product: Product!
}


`;