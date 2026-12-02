import express from "express"
import cors from "cors"
import { connectDb } from "./db.js"
import bcrypt from "bcrypt"

const app = express()

app.use(cors())
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.listen(3000)

app.locals.db = await connectDb()



app.post("/register", async (req, res) => {
    let db = req.app.locals.db
    let newUser = {
        username: req.body.username,
        email: req.body.email,
        password: bcrypt.hashSync(req.body.password, 12) 
    }

    let userExist = await db.collection("users").findOne({username: newUser.username}) 
    let response 

    if (!userExist) {
        response = await db.collection("users").insertOne(newUser) 

    } else {
        response = "El usuario ya está registrado"
    }

    res.send(response)
})

app.post("/login", async (req, res) => {
    let db = req.app.locals.db
    let user = {
        username: req.body.username,
        email: req.body.email,
        password: req.body.password 
    }

    let userExist = await db.collection("users").findOne({username: user.username}) 
    let correctPassword = bcrypt.compareSync(user.password, userExist.password)
    let response 

    if (userExist && correctPassword) {
        response = "Contraseña correcta" 

    } else {
        response = "Datos incorrectos. Inténtelo de nuevo"
    }

    res.send(response)
})