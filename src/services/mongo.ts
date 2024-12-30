import { MongoClient } from "mongodb";

const uri = `mongodb://${process.env.username}:${process.env.password}@localhost:27017`;
const client = new MongoClient(uri);

async function connectDB() {
    try {
      await client.connect();
      console.log('Database connection successful');
    } catch (error) {
      console.error('Database connection failed:', error);
    }
  }
  
  connectDB();
export const mongodb = client.db('libresoft');