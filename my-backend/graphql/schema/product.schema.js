import { gql } from "graphql-tag";
import { ProductType } from '../types/ProductType.js';

export const productSchema = gql`
  ${ProductType}

type Query {
  getProducts: [Product!]!
  getProductByBarcode(barcode: String!): Product
}

type Mutation {
  createProduct(name: String!, category: String!, supplierId: Int!, price: Float!, cost: Float!, image: String): Product!
}
`;