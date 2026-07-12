import { gql } from "graphql-tag";
import {SalesType} from "../types/SalesType.js"

export const salesSchema = gql`
  ${SalesType}

type Query {
  getTransactions: [Transaction!]!
  getDashboardStatistics: DashboardStats!
}

type Mutation {
  createTransaction(cashierId: Int!, items: [TransactionItemInput!]!, tax: Float!, total: Float!): Transaction!
}
`;