import express, { Request, Response } from 'express'
import initDB from './config/db'
import { userRoutes } from './modules/user/user.route'
import { authRoutes } from './modules/auth/auth.route'
import { vehicleRoutes } from './modules/vehicle/vehicle.route'
import { bookingRoutes } from './modules/booking/booking.route'

const app = express()
app.use(express.json())

initDB()


app.get('/', (req : Request, res : Response) => {
  res.send('Vehical server working')
})

app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/users", userRoutes);

app.use("/api/v1/vehicles", vehicleRoutes);

app.use("/api/v1/bookings", bookingRoutes);


app.use((req,res)=>{
  res.status(404).json({
    success  : false,
    message : "Route not found",
    path : req.path
  })
})

export default app;