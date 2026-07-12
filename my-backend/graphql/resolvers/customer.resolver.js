import db from '../../config/db.js';

export const customerResolvers = {
  Query: {
    getCustomers: async () => {
      const { rows } = await db.query('SELECT * FROM customers');
      return rows;
    }
  },
  Mutation: {
    createCustomer: async (_, args) => {
      const { name, phone, email, membership = 'Standard', discount = 0.00 } = args;
      const { rows } = await db.query(
        `INSERT INTO customers (name, phone, email, membership, discount) 
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [name, phone, email, membership, discount]
      );
      return rows[0];
    }
  }
};