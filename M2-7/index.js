import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDb } from "./db.js"
// import rooms from "./rooms.js"
import clients from "./clients.js"
// import reservations from "./reservations.js"
import data from "./data.js"


const app = express()
dotenv.config()

app.use(cors())
app.use(express.urlencoded({extended: false}))
app.use(express.json())

app.locals.db = await connectDb()

// app.use("/rooms", rooms)
app.use("/clients", clients)
// app.use("/reservations", reservations)
app.use("/create-data", data)

app.listen(process.env.PORT)