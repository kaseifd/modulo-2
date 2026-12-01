import { Router } from "express";

const router = Router()

let clients = [
    {
        "firstName": "Carlos",
        "lastName": "García López",
        "nationalId": "12345678A"
    },
    {
        "firstName": "María",
        "lastName": "Fernández Ruiz",
        "nationalId": "23456789B"
    },
    {
        "firstName": "Juan",
        "lastName": "Martínez Sánchez",
        "nationalId": "34567890C"
    }
]

let rooms = [
    {
        "roomNumber": 101,
        "status": "Available"
    },
    {
        "roomNumber": 102,
        "status": "Occupied"
    },
    {
        "roomNumber": 103,
        "status": "Available"
    },
    {
        "roomNumber": 104,
        "status": "Occupied"
    },
    {
        "roomNumber": 105,
        "status": "Available"
    },
    {
        "roomNumber": 106,
        "status": "Maintenance"
    },
    {
        "roomNumber": 107,
        "status": "Available"
    },
    {
        "roomNumber": 108,
        "status": "Occupied"
    }
]

let reservations = [
    {
        "client": "12345678A",
        "room": 102,
        "checkInDate": "2026-12-05",
        "checkOutDate": "2026-12-10"
    },
    {
        "client": "23456789B",
        "room": 104,
        "checkInDate": "2026-12-08",
        "checkOutDate": "2026-12-12"
    },
    {
        "client": "34567890C",
        "room": 108,
        "checkInDate": "2026-12-15",
        "checkOutDate": "2026-12-20"
    }
]

router.get("/", async (req, res) => {
    console.log("go");
    
    let db = req.app.locals.db
    const responseRooms = await db.collection("rooms").insertMany(rooms)
    const responseClients = await db.collection("clients").insertMany(clients)
    const responseReservations = await db.collection("reservations").insertMany(reservations)

    res.send({responseRooms, responseClients, responseReservations})
})

export default router