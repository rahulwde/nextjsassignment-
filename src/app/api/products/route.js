import { MongoClient, ServerApiVersion } from "mongodb";

let client;
let clientPromise;

if (!process.env.NEXT_PUBLIC_MONGODB_URI) {
  throw new Error("❌ Please add your MONGODB_URI in .env.local");
}

if (!clientPromise) {
  client = new MongoClient(process.env.NEXT_PUBLIC_MONGODB_URI, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });
  clientPromise = client.connect();
}

// POST -> Create product
export async function POST(req) {
  try {
    const body = await req.json();
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("products");

    const productData = {
      title: body.title,
      image: body.image,
      price: parseFloat(body.price),
      description: body.description,
      quantity: parseInt(body.quantity),
      stock: parseInt(body.stock),
      createdAt: new Date(),
    };

    const result = await collection.insertOne(productData);

    return new Response(JSON.stringify({ success: true, insertedId: result.insertedId }), { status: 201 });
  } catch (error) {
    console.error("❌ Error inserting product:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}

// GET -> Fetch all products
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("products");

    const products = await collection.find({}).toArray();

    return new Response(JSON.stringify({ success: true, products }), { status: 200 });
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
