import db from '../../config/db.js';

export const productResolvers = {
  Query: {
    getProducts: async () => {
      const { rows } = await db.query('SELECT *, supplier_id AS "supplierId" FROM products');
      return rows;
    },
    // High-speed index scan optimization execution
    getProductByBarcode: async (_, { barcode }) => {
      const { rows } = await db.query('SELECT *, supplier_id AS "supplierId" FROM products WHERE barcode = $1', [barcode]);
      return rows[0] || null;
    }
  },
  Mutation: {
    createProduct: async (_, args) => {
      const { name, category, supplierId, price, cost, image } = args;
      const { rows } = await db.query(
        `INSERT INTO products (name, category, supplier_id, price, cost, image) 
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *, supplier_id AS "supplierId"`,
        [name, category, supplierId, price, cost, image]
      );
      return rows[0];
    }
  }
};