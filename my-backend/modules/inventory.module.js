import { createModule } from 'graphql-modules';
import { inventorySchema } from '../graphql/schema/inventory.schema.js';
import { InventoryItem} from '../graphql/types/InventoryItemType.js';
import { inventoryResolvers } from '../graphql/resolvers/inventory.resolver.js';

export const inventoryModule = createModule({
  id: 'inventory-module',
  typeDefs: [inventorySchema, InventoryItem],
  resolvers: [inventoryResolvers]
});