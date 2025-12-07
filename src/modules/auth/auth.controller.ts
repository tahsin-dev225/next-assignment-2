import { Request, Response } from "express";
import { authService } from "./auth.service";


const createUser = async(req:Request, res : Response) =>{
  try {
    const result = await authService.createUser(req.body);
    
    const {id,name,email,role,phone} = result.rows[0];
      res.status(201).json({
        success : true,
        message: "User registered successfully",
        data : {id,name,email,phone,role}
      })

  } catch (err : any) {
    res.status(500).json({
      success : false,
      message : err?.message
    })
  }
}

const loginUser = async(req : Request, res : Response) =>{
  const {email , password } = req.body; 

  try {
    const result = await authService.loginUser(email,password);
    
    if(result === null){
      res.status(400).json({
        success : false,
        message: 'User not found.',
        data : result
      })
    }
    res.status(200).json({
      success : true,
      message: 'Login successfully.',
      data : result
    })

    } catch (err :any) {
      res.status(500).json({success : false, message: err?.message})
    }
}

export const authController ={
  createUser,
  loginUser
}