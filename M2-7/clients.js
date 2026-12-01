import { response, Router } from "express";
const router = Router()

router.post("/new-client", async (req, res) => {
    const db = req.app.locals.db

    let newClient = req.body
    let nationalId = req.body.nationalId

    let clientExist = await db.collection("clients").findOne({ nationalId: nationalId })

    let response

    if (!clientExist) {
        const result = await db.collection("clients").insertOne(newClient)
        response =  {
            message: "Cliente registrado correctamente",
            state: true,
            insertedId: result.insertedId
        }

    } else {
        response = {
            message: "El cliente ya está registrado",
            state: false,
            insertedId: {}
        }
    }

    res.send(response)
})

router.put("/edit-client", async (req, res) => {
    const db = req.app.locals.db

    let client = req.body
    let nationalId = req.body.nationalId

    let clientExist = await db.collection("clients").findOne({ nationalId: nationalId })

    let response

    if (clientExist) {
        const result = await db.collection("clients").updateOne({nationalId:nationalId}, {$set: client})
        
        response =  {
            message: "Cliente actualizado",
            state: true,
            insertedId: result
        }

    } else {
        response = {
            message: "El cliente no existe",
            state: false,
        }
    }

    res.send(response)
})
export default router