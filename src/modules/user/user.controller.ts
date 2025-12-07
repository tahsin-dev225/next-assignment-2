import { Request, Response } from "express";
import { userServices } from "./user.service";
import config from "../../config";
import jwt, { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db";


const getUser =   async(req:Request, res : Response)=>{
  try {
    const result = await userServices.getUser()
    
    res.status(200).json({
      success : true,
      message : "Users retrieved successfully",
      data : result.rows,
    })
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const getSingleUser =  async(req:Request, res : Response)=>{
  try {
    const result = await userServices.getSingleUser(req.params.userId as string)

    if(result.rows.length === 0){
      res.status(404).json({
        success : false,
        message : "User not found.",
      })
    }else{
      res.status(200).json({
        success : true,
        message : "User got successfully",
        data : result.rows[0],
      })
    }
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const UpdateUser = async(req:Request, res : Response)=>{
  const header = req.headers.authorization!;
  const token = header.split(" ")[1];
  const decoded = jwt.verify(token!, config.jwtSecret as string ) as JwtPayload;
  const currentUser = parseInt(req.params.userId as string);

  try {
    if(decoded.userId === currentUser || decoded.role === 'admin'){
      const userDb =await pool.query('SELECT * FROM users WHERE id = $1', [req.params.userId]);
      const cUser = userDb.rows[0]
      const {name , email, phone, role} = req.body;

      const result = await userServices.updateUser(name|| cUser.name, email || cUser.email, phone || cUser.phone, role || cUser.role, req.params.userId!);
      res.status(200).json({
        success : true,
        message : "User updated successfully",
        data : result.rows[0],
      })
    }else{
        res.status(400).json({
        success : true,
        message : "Unothorized",
      })
    }
    
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}

const deleteUser = async(req:Request, res : Response)=>{
  try {
    const result = await userServices.deleteUser(req.params.userId!)
    console.log(result)
    if(result.rowCount === 0){
      res.status(404).json({
        success : false,
        message : "User not found.",
      })
    }else{
      res.status(200).json({
        success : true,
        message : "User deleted successfully",
        data : null,
      })
    }
    
  } catch (err : any) {
    res.status(500).json({success : false ,message : err?.message})
  }
}


export const userControllers = {
  getUser,
  getSingleUser,
  UpdateUser,
  deleteUser
}