import userModel from "../Models/userModel.js"
export const registerController=async(req , res,next)=>{
    
         const{name,email,password}=req.body 
     if(!name){
        next('name is required')
     }
      if(!email){
       next('email is required')
     }
      if(!password){
        next('password is required')
     }
     const existingUser=await userModel.findOne({email})
    if(existingUser){
       return next('email alreday registered')
        }
    const user=await userModel.create({name,email,password})
    const token= user.genJWT()
    res.status(200).send({message:'user created successfully', success:true, 
        user:{
            name:user.name,
            lastName:user.lastName,
            email:user.email,
            location:user.location
        }
        ,token})
    }

    export const loginController=async(req ,res ,next)=>{
    const{email,password}=req.body
    if(!email || !password){
        next('provide all the fields')
    }
const user=await userModel.findOne({email})
    if (!user){
        next('Invalid username or password')
    }
const isMatch=await user.comparePassword(password)
if(!isMatch){
    next('Invalid password')
}
 const token= user.genJWT()
res.status(200).json({
    message:'login successfully',
    success:true,
    user:{
        name:user.name,
            lastName:user.lastName,
            email:user.email,
            location:user.location
        }
        ,token})
    }
   
    

