import { response, Router } from "express";
const router = Router()

router.post("/new-client", async (req, res) => {
    const db = req.app.locals.db

    let newClient = req.body
    let nationalId = req.body.nationalId

    let clientExist = await db.collection("clients").findOne({ nationalId: nationalId })

    let response

    if (!clientExist) {
        response = await db.collection("clients").insertOne(newClient)

    } else {
        response = "El cliente ya está registrado"
    }

    res.send(response)
})

export default router