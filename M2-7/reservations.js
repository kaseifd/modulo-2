import { Router } from "express";
const router = Router()



router.put("/reserve-room", async (req, res) => {
    const db = req.app.locals.db

    let selectedRoomNumber = parseInt(req.body.selectedRoomNumber)
    let nationalId = req.body.nationalId

    let clientExist = await db.collection("clients").findOne({ nationalId: nationalId })

    let selectedRoom = await db.collection("rooms").findOne({ roomNumber: selectedRoomNumber })

    console.log(selectedRoom);
    
    
    let newReservation = {
        "client": nationalId,
        "room": selectedRoomNumber,
        "checkInDate": req.body.checkInDate,
        "checkOutDate": req.body.checkInDate
    }
    
    let response

    if (clientExist && selectedRoom.status == "Available") {
        let resultReservation = await db.collection("reservations").insertOne({newReservation})

        let resultRoom = await db.collection("rooms").updateOne({roomNumber: selectedRoomNumber}, {$set: {status:"Occupied"}})

        response = {
            message: "Reserva hecha",
            reservationId: resultReservation.insertedId,
            roomUpdate: resultRoom.acknowledged,
        }
    }

    if (clientExist && selectedRoom.status != "Available") {
        response = {
            message: "Habitación no disponible",
            reservationId: "",
            roomUpdate: false,
        }
    }

    if (!clientExist) {
        response = {
            message: "El cliente no está registrado",
            reservationId: "",
            roomUpdate: false,
        }
    }

    res.send(response)
})



export default router