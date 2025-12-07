import { Request, Response } from "express";
import { bookingServices } from "./booking.service";
import { pool } from "../../config/db";


const createBooking = async(req:Request, res : Response) =>{
  try {
    const startDate = new Date(req.body.rent_start_date as string);
    const endDate = new Date(req.body.rent_end_date as string);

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

// const UpdateBooking = async(req:Request, res : Response)=>{
//   const {name , email, phone, role} = req.body;
//   try {
//     const result = await userServices.updateUser(name, email,phone, role, req.params.userId!)

//     if(result.rows.length === 0){
//       res.status(404).json({
//         success : false,
//         message : "User not found.",
//       })
//     }else{
//       res.status(200).json({
//         success : true,
//         message : "User updated successfully",
//         data : result.rows[0],
//       })
//     }
//   } catch (err : any) {
//     res.status(500).json({success : false ,message : err?.message})
//   }
// }

const deleteBooking = async(req:Request, res : Response)=>{
  try {
    const result = await bookingServices.deleteBooking(req.params.bookingId!)
    console.log(result)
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
  deleteBooking
}