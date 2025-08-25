import userModel from "../Models/userModel.js"

export const updateController=async(req,res ,next)=>{

    const{name,lastName,email,location}=req.body 
    if(!name||!lastName||!email||!location){
        next('provide all the fields')
    }
 const user=await userModel.findOne({_id:req.user.userId}) 
  user.name=name,
  user.lastName=lastName,
  user.email=email,
  user.location=location

await user.save()

const token=user.genJWT()
res.status(200).json({user,token})
}