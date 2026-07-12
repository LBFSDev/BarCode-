import { gql } from "graphql-tag";
export const ProductType = gql`


type Product {
  id: ID!
  barcode: String!
  name: String!
  category: String!
  supplierId: Int
  price: Float!
  cost: Float!
  image: String
}
`;


// import { gql } from "graphql-tag";
// export const ProductType = gql`
// enum Category {
//   Electronics
//   Accessories
//   Wearables
// }

// type Product {
//   id: ID!
//   barcode: String!
//   name: String!
//   category: Category!
//   supplierId: Int
//   price: Float!
//   cost: Float!
//   image: String
// }
// `;