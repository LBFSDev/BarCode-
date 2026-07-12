import { createModule } from 'graphql-modules';
import { productSchema } from '../graphql/schema/product.schema.js';
import { ProductType } from '../graphql/types/ProductType.js';
import { productResolvers } from '../graphql/resolvers/product.resolver.js';

export const productModule = createModule({
  id: 'product-module',
  typeDefs: [productSchema, ProductType],
  resolvers: [productResolvers]
});