import express from "express";
import cors from "cors";
import path from "path";
import multer from "multer";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";
import { createApplication } from "graphql-modules";

import { authModule } from "./modules/auth.module.js";
import { customerModule } from "./modules/customer.module.js";
import { productModule } from "./modules/product.module.js";
import { inventoryModule } from "./modules/inventory.module.js";
import { salesModule } from "./modules/sales.module.js";


const application = createApplication({
  modules: [
    authModule,
    customerModule,
    productModule,
    inventoryModule,
    salesModule
  ]
});

//console.log(Object.keys(application));
const server = new ApolloServer({
  schema: application.createSchemaForApollo(),
  executor: application.createApolloExecutor(),
  introspection: true
});


await server.start();


const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// ===============================
// Product Image Upload
// ===============================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/products");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname;

    cb(null, uniqueName);
  }

});


const upload = multer({
  storage
});


// expose uploaded images
app.use(
  "/uploads",
  express.static("uploads")
);


// upload endpoint
app.post(
  "/upload/product-image",
  upload.single("image"),
  (req, res) => {

    if (!req.file) {
      return res.status(400).json({
        message: "No image received"
      });
    }


    const imageUrl =
      `http://localhost:4000/uploads/products/${req.file.filename}`;


    res.json({
      url: imageUrl
    });

  }
);


// ===============================
// GraphQL API
// ===============================

app.use(
  "/graphql",
  expressMiddleware(server, {

    context: async ({ req }) => {

      return {
        token: req.headers.authorization || ""
      };

    }

  })
);



app.listen(4000, () => {
  console.log(
    "🚀 Server ready at http://localhost:4000/graphql"
  );
});