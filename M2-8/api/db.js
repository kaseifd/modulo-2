import { MongoClient } from "mongodb";

export async function connectDb() {
    const client = await MongoClient.connect("mongodb://admin:admin123@127.0.0.1:27017")
    return client.db(facebook)
}