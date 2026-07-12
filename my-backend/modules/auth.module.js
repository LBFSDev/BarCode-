import { createModule } from 'graphql-modules';
import { authSchema } from '../graphql/schema/auth.schema.js';
import { UserType } from '../graphql/types/UserType.js';
import { authResolvers } from '../graphql/resolvers/auth.resolver.js';

export const authModule = createModule({
  id: 'auth-module',
  typeDefs: [authSchema, UserType],
  resolvers: [authResolvers]
});

