import db from '../../config/db.js';
import bcrypt from 'bcrypt'; // For secure password hashing matching DB requirements

export const authResolvers = {
  Query: {
    getRoles: () => ['Admin', 'Manager', 'Cashier', 'Inventory Staff'],
    getUsers: async () => {
      const { rows } = await db.query('SELECT id, username, email, role, created_at AS "createdAt" FROM users');
      return rows;
    }
  },
  Mutation: {
    createUser: async (_, { username, email, password, role }) => {
      const passwordHash = await bcrypt.hash(password, 10);
      const { rows } = await db.query(
        `INSERT INTO users (username, email, password_hash, role) 
         VALUES ($1, $2, $3, $4) RETURNING id, username, email, role, created_at AS "createdAt"`,
        [username, email, passwordHash, role]
      );
      return rows[0];
    }
  }
};