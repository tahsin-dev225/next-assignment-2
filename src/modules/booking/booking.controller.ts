import { Request, Response } from "express";
import { bookingServices } from "./booking.service";
import { pool } from "../../config/db";
import config from "../../config";
import jwt, { JwtPayload } from "jsonwebtoken";


const createBooking = async(req:Request, res : Response) =>{
  try {
    const startDate = new Date(req.body.rent_start_date as string);
    const endDate = new Date(req.body.rent_end_date as string);
    console.log(req.user)

    if(endDate.getTime() > startDate.getTime()){
      const result = await bookingServices.createBooking(req.body);
      res.status(201).json({
        "success": true,
        "message": "Booking created successfully",
        data : result
      })
    }else{
      res.status(400).json({
        "success": true,
        "message": "Rent-end date can't be bigger than rent-start-date.",
      })
    }
  } catch (err : any) {
    res.status(500).json({
      success : false,
      message : err?.message
    })
  }
}


const getBooking =   async(req:Request, res : Response)=>{
  try {
    const result = await bookingServices.getAllBooking()
    
    res.status(200).json({
      success : true,
      message : "Bookings retrieved successfully",
      data : result.rows,
    })
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const getSingleBooking =  async(req:Request, res : Response)=>{
  try {
    const result = await bookingServices.getSingleBooking(req.params.bookingId!);

    if(result.rows.length === 0){
      res.status(404).json({
        success : false,
        message : "Booking not found.",
      })
    }else{
      res.status(200).json({
        success : true,
        message : "Booking retrieved successfully",
        data : result.rows[0],
      })
    }

    
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const UpdateBooking = async(req:Request, res : Response)=>{
  const header = req.headers.authorization!;
  const token = header.split(" ")[1];
  const decoded = jwt.verify(token!, config.jwtSecret as string ) as JwtPayload;

  const currentBookings =await pool.query('SELECT * FROM bookings WHERE id = $1', [req.params.bookingId]);
  const currentUser = currentBookings.rows[0].customer_id;
  const reqDate = currentBookings.rows[0].rent_start_date;
  const today = new Date();
  const todayTime = today.getTime();
  const reqTime = reqDate.getTime();



  try {
    if(decoded.role === 'admin' && req.body.status === 'returned'){
        const status = req.body.status;
        const updateCancle =await bookingServices.updateBooking(req.params.bookingId!, status);
        
        const updateVehicleStatus = await pool.query(`UPDATE vehicles SET availability_status=$1 WHERE id=$2 RETURNING *`,
          [ status,currentBookings.rows[0].vehicle_id]);

        res.status(404).json({
          success : true,
          message : "Booking returned.",
          data : {
            data : updateCancle.rows[0],
            vehicle : updateVehicleStatus.rows[0].availability_status
          }
        })
      }else if(decoded.userId === currentUser ){
        if(todayTime < reqTime){
          const status = req.body.status;
          const updateCancle =await bookingServices.updateBooking(req.params.bookingId!, status);

          res.status(404).json({
            success : true,
            message : "Booking cancel.",
            data : updateCancle.rows[0]
          })
        }
      res.status(404).json({
          success : false,
          message : "cancel date expired."
        })
      } 
    
      else{
        res.status(400).json({
        success : false,
        message : "Unothorized",
      })
    }

        res.status(404).json({
          success : false,
          message : "Wrong info."
        })
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}


const deleteBooking = async(req:Request, res : Response)=>{
  try {
    const result = await bookingServices.deleteBooking(req.params.bookingId!)
    if(result.rowCount === 0){
      res.status(404).json({
        success : false,
        message : "Booking not found.",
      })
    }else{
      res.status(200).json({
        success : true,
        message : "Booking deleted successfully",
        data : null,
      })
    }
    
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}


export const bookingControllers = {
  createBooking,
  getBooking,
  getSingleBooking,
  UpdateBooking,
  deleteBooking
}