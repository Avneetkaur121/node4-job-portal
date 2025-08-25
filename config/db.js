import mongoose from "mongoose"

const connectdb=async()=>{
try{
    const conn=await mongoose.connect(process.env.MONGODB_URL)
    console.log(`Connected to MONGODB Database ${mongoose.connection.host}`.bgCyan.white)

}catch(error){
    console.log(`MONGODB ERROR ${error}`.bgRed)
}
}
export default connectdb