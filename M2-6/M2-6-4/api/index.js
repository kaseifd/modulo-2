import express from "express"
import cors from "cors"
import { connectDb } from "./db.js"
import dotenv from "dotenv"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.urlencoded({extended: false}))
app.use(express.json()) 
app.listen(process.env.PORT)

let db = await connectDb()

app.get("/restaurant/menus", async (req, res) => {
    let menus = await db.collection("menus").find().toArray()
    res.send(menus)
})

app.post("/restaurant/add-menu", async (req, res) => {
    let newMenu = req.body
    let response = await db.collection("menus").insertOne(newMenu)
    res.send(response)
})

app.put("/restaurant/edit-menu", async (req, res) => {
    let editedMenu = req.body

    // esta forma tiene editedMenu {
    // "number": 9,
    // "firstCourse": "Croquetas de jamón",
    // "secondCourse": "Bacalao al pil pil",
    // "dessert": "Tarta de manzana",
    // "price": 19.50
    // }

    let response = await db.collection("menus").updateOne({number: editedMenu.number}, 
    {$set: {
        firstCourse: editedMenu.firstCourse, 
        secondCourse: editedMenu.secondCourse, 
        dessert: editedMenu.dessert, 
        price: editedMenu.price
        }
    })

    res.send(response)
})

app.delete("/restaurant/delete-menu", async (req, res) => {
    let selectedMenu = req.body
    let response = await db.collection("menus").deleteOne({number: selectedMenu.number})
    res.send(response)
})