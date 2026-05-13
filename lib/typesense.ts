


// import Typesense from "typesense";

// // Initialize Typesense client
// export const typesenseClient = new Typesense.Client({
//   nodes: [
//     {
//       host: process.env.TYPESENSE_HOST || "localhost",
//       port: Number.parseInt(process.env.TYPESENSE_PORT || "8108"),
//       protocol: "https", // Change to https
//     },
//   ],
//   apiKey: process.env.NEXT_PUBLIC_TYPESENSE_API_KEY || "",
//   connectionTimeoutSeconds: 10, // Increased for reliability
//   retryIntervalSeconds: 0.2,
//   numRetries: 3,
// });

// // Define the collection name and schema
// export const COLLECTION_NAME = process.env.TYPESENSE_COLLECTION_NAME;

// // Define the schema for your collection
// export interface ProductDocument {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   category: string;
//   created_at: number;
// }


import Typesense from "typesense";

// Initialize Typesense client
export const typesenseClient = new Typesense.Client({
  nodes: [
    {
      host: process.env.TYPESENSE_HOST || "localhost",
      port: Number.parseInt(process.env.TYPESENSE_PORT || "8108"),
      protocol: "https", // Confirmed working
    },
  ],
  apiKey: process.env.NEXT_PUBLIC_TYPESENSE_API_KEY || process.env.api_key || "",
  connectionTimeoutSeconds: 10,
  retryIntervalSeconds: 0.2,
  numRetries: 3,
});

export const COLLECTION_NAME = process.env.TYPESENSE_COLLECTION_NAME;

// Schema-aligned interface
export interface GatedCommunityDocument {
  id: string;
  name: string;
  area: string;
  pincode: string;
}