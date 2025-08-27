import { MongoClient, ServerApiVersion } from "mongodb";
 
export const collectionNameObj = {
  userCollection : "test_user"
}
  
export default function dbConnect(collectionName) {
  const uri = process.env.NEXT_PUBLIC_MONGODB_URI;

  if (!uri) {
    throw new Error("❌ Please add your MONGODB_URI to .env.local");
  }

  
   const client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
  return client.db(process.env.DB_NAME).collection(collectionName)
 }
