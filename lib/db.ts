import { MongoClient } from 'mongodb';

const store = globalThis as unknown as { mongo?: Promise<MongoClient> };

export async function getMessages() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');
  store.mongo ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch((e) => {
    store.mongo = undefined;
    throw e;
  });
  return (await store.mongo).db('felfel').collection('messages');
}
