import { authResolvers } from './auth.resolver.js';
import { productResolvers } from './product.resolver.js';
import { customerResolvers } from './customer.resolver.js';
import { inventoryResolvers } from './inventory.resolver.js';
import { salesResolvers } from './sales.resolver.js';

export const resolvers = {
  Query: {
    ...authResolvers.Query,
    ...productResolvers.Query,
    ...customerResolvers.Query,
  },
  Mutation: {
    ...authResolvers.Mutation,
    ...productResolvers.Mutation,
    ...customerResolvers.Mutation,
    ...inventoryResolvers.Mutation,
    ...salesResolvers.Mutation,
  },
  Product: productResolvers.Product
};