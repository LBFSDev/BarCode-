import db from '../../config/db.js';

export const salesResolvers = {
  Query: {
    getTransactions: async () => {
      const { rows } = await db.query('SELECT id, total, tax, created_at AS "createdAt" FROM sales');
      return rows;
    },
    getDashboardStatistics: async () => {
      // Multi-table composite metric queries
      const revQuery = await db.query('SELECT SUM(total) as revenue, COUNT(id) as count FROM sales');
      const custQuery = await db.query('SELECT COUNT(id) as customers FROM customers');
      
      return {
        totalRevenue: parseFloat(revQuery.rows[0].revenue) || 0.0,
        totalSalesCount: parseInt(revQuery.rows[0].count) || 0,
        netProfit: (parseFloat(revQuery.rows[0].revenue) || 0.0) * 0.25, // Mock metric or cost algorithm calculation
        activeCustomers: parseInt(custQuery.rows[0].customers) || 0
      };
    }
  },
  Mutation: {
    createTransaction: async (_, { cashierId, items, tax, total }) => {
      const client = await db.connect();
      try {
        await client.query('BEGIN'); // Strict operational transaction block
        
        // 1. Create central transaction log inside sales ledger
        const salesRes = await client.query(
          'INSERT INTO sales (cashier_id, tax, total) VALUES ($1, $2, $3) RETURNING id, total, tax, created_at AS "createdAt"',
          [cashierId, tax, total]
        );
        const saleId = salesRes.rows[0].id;

        for (const item of items) {
          // 2. Append item lines to sales break-down map bridge
          await client.query(
            'INSERT INTO sales_items (sale_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
            [saleId, item.productId, item.quantity, item.price]
          );

          // 3. Deduct active stock inside current warehouse state context
          await client.query(
            'UPDATE inventory SET quantity = quantity - $2 WHERE product_id = $1',
            [item.productId, item.quantity]
          );

          // 4. Log the modification payload to the immutable operational tracking trail
          await client.query(
            'INSERT INTO inventory_logs (product_id, quantity) VALUES ($1, $2)',
            [item.productId, -item.quantity] // Negative delta for sales outflow
          );
        }

        await client.query('COMMIT');
        return salesRes.rows[0];
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      } finally {
        client.release();
      }
    }
  }
};