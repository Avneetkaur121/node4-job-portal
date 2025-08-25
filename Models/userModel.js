import mongoose from 'mongoose'
import validator from 'validator'
import bcrypt from 'bcryptjs'
import JWT from 'jsonwebtoken'

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'name is required']
    },
    lastName:{
        type:String
    },
    email:{
        type:String,
        required:[true,'email is required'],
        unique:true,
        validate:validator.isEmail
    },
    password:{
        type:String,
        required:[true,'password is required'],
        minlenghth:7
    },
    location:{
        type:String,
        default:'mumbai'
    }},
        {timestamps:true}
    )

    userSchema.pre('save',async function(){
        if(! this.isModified) return
      const salt=await bcrypt.genSalt(10)
      this.password=await bcrypt.hash(this.password,salt)
    })

    userSchema.methods.comparePassword=async function(userpassword){
       const isMatch=await bcrypt.compare(userpassword,this.password)
       return(isMatch) 
    }


    userSchema.methods.genJWT= function(){
        return JWT.sign({userId:this._id},process.env.SECRET_KEY,{expiresIn:'7 days'})
    }
export default mongoose.model('User',userSchema)