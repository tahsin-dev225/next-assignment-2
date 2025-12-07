import { Request, Response } from "express";
import { vehicleServices } from "./vehicle.service";


const createVehicle = async(req:Request, res : Response) =>{
  try {
    const result = await vehicleServices.createVehicle(req.body);

    res.status(201).json({
      "success": true,
      "message": "Vehicle created successfully",
      data : result.rows[0]
    })
  } catch (err : any) {
    res.status(500).json({
      success : false,
      message : err?.message
    })
  }
}


const getVehicles =   async(req:Request, res : Response)=>{
  try {
    const result = await vehicleServices.getAllVehicles();

    if(result.rows.length > 0){
        res.status(200).json({
        success : true,
        message : "Vehicles retrieved successfully",
        data : result.rows
      }
    )
      res.status(200).json({
        success : true,
        message : "No vehicles found",
        data : result.rows,
      })
    }
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const getSingleVehicle =  async(req:Request, res : Response)=>{
  try {
    const result = await vehicleServices.getSingleVehicle(req.params.vehicleId as string)

    if(result.rows.length === 0){
      res.status(404).json({
        success : false,
        message : "Vehicle not found.",
      })
    }else{
      res.status(200).json({
        success : true,
        message : "Vehicle retrieved successfully",
        data : result.rows[0],
      })
    }

    
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const UpdateVehicle = async(req:Request, res : Response)=>{
  const {vehicle_name, type, registration_number, daily_rent_price, availability_status} = req.body;
  try {
    const result = await vehicleServices.updateVehicle( req.params.vehicleId!, vehicle_name, type, registration_number, daily_rent_price, availability_status)

    if(result.rows.length === 0){
      res.status(404).json({
        success : false,
        message : "Vehicle not found.",
      })
    }else{
      res.status(200).json({
        success : true,
        message : "Vehicle updated successfully",
        data : result.rows[0],
      })
    }
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const deleteVehicle = async(req:Request, res : Response)=>{
  try {
    const result = await vehicleServices.deleteVehicle(req.params.vehicleId!)
    
    if(result.rowCount === 0){
      res.status(404).json({
        success : false,
        message : "Vehicle not found.",
      })
    }else{
      res.status(200).json({
        success : true,
        message : "Vehicle deleted successfully",
      })
    }
    
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}



export const vehicleController ={
  createVehicle,
  getVehicles,
  getSingleVehicle,
  UpdateVehicle,
  deleteVehicle
}