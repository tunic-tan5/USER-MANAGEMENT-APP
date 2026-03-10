import exp from 'express'
import { UserModel } from '../models/UserModel.js'
//create a mini-express app
 export const UserApp=exp.Router()
//user api routes

//create a user
UserApp.post('/users',async(req,res)=>{
    //get new user
    const newUser=req.body
    //create user document
    const newUserDocument= await new UserModel(newUser)
    //save new user
    let user=await newUserDocument.save()
    //send res
    res.status(201).json({message:"User Created",payload:user})
})


//read all users
UserApp.get('/users',async(req,res)=>{
    let allUsers=await UserModel.find()
    //send res
    res.status(200).json({message:"All Users",payload:allUsers})
})

//read a user by id
// get request handler route using id
UserApp.get('/users/:id',async(req,res)=>{
    //read id from url parameter
    let userId=req.params.id//params returns an obj
    console.log(userId)
    //read user by id
    let user= await UserModel.findById(userId);
    //send response 
    if(!user){
        return res.status(404).json({message:"User Not Found"});
    }
    res.status(200).json({message:'User',payload:user })
    

})

//delete a user by id
UserApp.delete('/users/:id',async(req,res)=>{
    //get user object id
    let userId=req.params.id;
    //update user in db
    let updatedUserDoc=await UserModel.findByIdAndUpdate(userId,{$set:{status:false}},{new:true});
    //send res
    if (!updatedUserDoc) {
            return res.status(404).json({message: "User Not Found"});
        }

    res.status(200).json({message:"Updated user",payload:updatedUserDoc});
})

//activate the user change the status to true
UserApp.patch("/users/:id",async(req,res)=>{
     //get user object id
    let userId=req.params.id;
    //update user in db
    let updatedUserDoc=await UserModel.findByIdAndUpdate(userId,{$set:{status:true}},{new:true});
    //send res
    if (!updatedUserDoc) {
            return res.status(404).json({message: "User Not Found"});
        }

    res.status(200).json({message:"Updated user",payload:updatedUserDoc});
})







//update a user by id