import { createModule } from 'graphql-modules';
import { salesSchema } from '../graphql/schema/sales.schema.js';
import { SalesType } from '../graphql/types/SalesType.js';
import { salesResolvers } from '../graphql/resolvers/sales.resolver.js';

export const salesModule = createModule({
  id: 'sales-module',
  typeDefs: [salesSchema, SalesType],
  resolvers: [salesResolvers]
});