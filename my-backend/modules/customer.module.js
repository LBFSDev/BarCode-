import { createModule } from 'graphql-modules';
import { customerSchema } from '../graphql/schema/customer.schema.js';
import { CustomerType } from '../graphql/types/CustomerType.js';
import { customerResolvers } from '../graphql/resolvers/customer.resolver.js';

export const customerModule = createModule({
  id: 'customer-module',
  typeDefs: [customerSchema, CustomerType],
  resolvers: [customerResolvers]
});