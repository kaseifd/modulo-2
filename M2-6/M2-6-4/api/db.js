import { MongoClient } from "mongodb"

export async function connectDb() {
    const client = await MongoClient.connect(process.env.URI)
    return client.db("restaurant")
}