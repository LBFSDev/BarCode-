import { gql } from "graphql-tag";
import {InventoryItem} from '../types/InventoryItemType.js';

export const inventorySchema = gql`
    ${InventoryItem}

type Query {
  getInventory: [InventoryItem!]!
  getLowStockProducts: [InventoryItem!]!
}

type Mutation {
  adjustInventory(productId: Int!, quantity: Int!): InventoryItem!
}
`;