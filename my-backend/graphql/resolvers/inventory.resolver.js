import db from '../../config/db.js';

export const inventoryResolvers = {
  Query: {
    getInventory: async () => {
      const { rows } = await db.query('SELECT *, minimum_stock AS "minimumStock", updated_at AS "updatedAt" FROM inventory');
      return rows;
    },
    getLowStockProducts: async () => {
      // Logic targets records matching conditions where stock drops below configured minimum alert baseline
      const { rows } = await db.query(
        'SELECT *, minimum_stock AS "minimumStock" FROM inventory WHERE quantity <= minimum_stock'
      );
      return rows;
    }
  },
  InventoryItem: {
    // Nested resolver to automatically bridge the foreign key relationship
    product: async (parent) => {
      const { rows } = await db.query('SELECT * FROM products WHERE id = $1', [parent.product_id]);
      return rows[0];
    }
  },
  Mutation: {
    adjustInventory: async (_, { productId, quantity }) => {
      const client = await db.connect();
      try {
        await client.query('BEGIN'); // Start ACID Transaction
        
        // 1. Update master inventory level
        const { rows } = await client.query(
          `UPDATE inventory SET quantity = quantity + $2, updated_at = CURRENT_TIMESTAMP 
           WHERE product_id = $1 RETURNING *, minimum_stock AS "minimumStock"`,
          [productId, quantity]
        );
        
        // 2. Append history audit to tracking trail table (supports positive/negative adjustments)
        await client.query(
          'INSERT INTO inventory_logs (product_id, quantity) VALUES ($1, $2)',
          [productId, quantity]
        );
        
        await client.query('COMMIT');
        return rows[0];
      } catch (e) {
        await client.query('ROLLBACK');
        throw e;
      } finally {
        client.release();
      }
    }
  }
};