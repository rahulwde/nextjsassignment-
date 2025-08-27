import { MongoClient, ServerApiVersion, ObjectId } from "mongodb";

async function getProduct(id) {
  if (!process.env.NEXT_PUBLIC_MONGODB_URI) throw new Error("MONGODB_URI not found");
  const client = new MongoClient(process.env.NEXT_PUBLIC_MONGODB_URI, {
    serverApi: { version: ServerApiVersion.v1 },
  });

  await client.connect();
  const db = client.db(process.env.DB_NAME);
  const collection = db.collection("products");

  const product = await collection.findOne({ _id: new ObjectId(id) });
  await client.close();
  return product;
}

export default async function ProductDetails({ params }) {
  const { id } = params;
  const product = await getProduct(id);

  if (!product) return <p className="p-6">Product not found</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded-xl mt-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-96 object-cover rounded"
      />
      <h1 className="text-3xl font-bold mt-4">{product.title}</h1>
      <p className="text-gray-700 mt-2">{product.description}</p>
      <p className="font-semibold mt-2">Price: ৳{product.price}</p>
      <p>Quantity: {product.quantity}</p>
      <p>Stock: {product.stock}</p>
      <p className="text-gray-400 mt-2">
        Added on: {new Date(product.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}
