import express, { urlencoded } from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDb } from "./db.js"

const app = express()
dotenv.config()

app.use(cors())
app.use(express.urlencoded({extended: false}))
app.use(express.json)

app.use("/rooms", rooms)
app.use("/clients", clients)
app.use("/bookings", bookings)

app.listen(process.env.PORT)

app.locals.db = await connectDb()