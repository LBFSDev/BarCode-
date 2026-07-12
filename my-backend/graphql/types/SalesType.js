import { gql } from "graphql-tag";
export const SalesType = gql`

input TransactionItemInput {
  productId: Int!
  quantity: Int!
  price: Float!
}

type Transaction {
  id: ID!
  total: Float!
  tax: Float!
  createdAt: String!
}

type DashboardStats {
  totalRevenue: Float!
  totalSalesCount: Int!
  netProfit: Float!
  activeCustomers: Int!
}

`;