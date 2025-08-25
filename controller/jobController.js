import mongoose from "mongoose"
import moment from "moment"
import jobModel from "../Models/jobModel.js"


export const createJobController=async(req,res ,next)=>{
  const{company,position}=req.body 
  if(!company||!position){
   return  next('please provide all fields')
  }
  req.body.createdBy=req.user.userId

  const job=await jobModel.create(req.body)
  res.status(200).json({job})
}

export const getJobController=async(req ,res ,next)=>{
  //seraching
   const {status,workType,search,sort}=req.query

   const queryObject={
     createdBy:req.user.userId
   }

   if(status && status !== 'all'){
     queryObject.status=status}
     if(workType && workType !== 'all'){
      queryObject.workType=workType
     }
     if(search){
      queryObject.position={$regex: search   , $options:"i"}
     }
     //sorting
  let queryResult=jobModel.find(queryObject)
   if(sort==='latest'){
      queryResult=queryResult.sort('-createdAt')
   }
    if(sort==='oldest'){
      queryResult=queryResult.sort('createdAt')
   }
    if(sort==='a-z'){
      queryResult=queryResult.sort('position')
   }
    if(sort==='z-a'){
      queryResult=queryResult.sort('-position')
   }
  //pagination
   const page=Number(req.query.page) ||1
   const limit=Number(req.query.limit) ||10
   const skip=(page-1)*limit

   queryResult=queryResult.skip(skip).limit(limit)

   const totaljobs=await jobModel.countDocuments(queryResult)
   const numofpage=Math.ceil(totaljobs/limit)
   const job=await queryResult
  //const job=await jobModel.find({createdBy:req.user.userId})
  res.status(200).json({
    totaljobs,
    numofpage,
    job
  })
}

export const updatejobController=async(req,res,next)=>{
  const {id}=req.params

  const job=await jobModel.findOne({_id:id})
  if(!job){
    return next(`no job found with this ${id}`)
  }
  if(!req.user.userId===job.createdBy.toString ()){
    return next('you are not authorized to update this job')
  }
  const updatejob=await jobModel.findByIdAndUpdate({_id:id},req.body,{
    new:true,
    runValidators:true
  })
  res.status(200).json({updatejob})
}

export const deletejobController=async(req,res,next)=>{
  const {id}=req.params
  const job=await jobModel.findOne({_id:id})
  if(!job){
    return next(`no job found with this ${id}`)
  }
  if(!req.user.userId===job.createdBy.toString ()){
    return next('you are not authorized to update this job')
  }
  const deletejob=await jobModel.deleteOne()
  res.status(200).json({deletejob})

}

export const statsjobController=async(req,res,next)=>{
 const stats=await jobModel.aggregate([
  {
    $match:{
      createdBy:new mongoose.Types.ObjectId(req.user.userId)
    }
  },
   {
     $group:{
       _id:'$status',
       count: {$sum:1}

     }
   }
 ])

 const defaultStats={
  pending:stats.pending || 0,
  interview:stats.interview ||0,
  reject:stats.reject ||0
 }

 let monthlyApplication=await jobModel.aggregate([
  {
    $match:{
      createdBy:new mongoose.Types.ObjectId(req.user.userId)
    }
  },
   {
     $group:{
       _id:{
       year:{ $year:'$createdAt'},
       month:{ $month:'$createdAt'}
       },
       count: {$sum:1}

     }
   }
 ])

 monthlyApplication=monthlyApplication.map(item=>{
  const {_id:{year,month},count}=item
  const date=moment().month(month-1).year(year).format('MMM Y')
  return{date,count}
 })
 .reverse()
 res.status(200).json({totaljob:stats.length,defaultStats,monthlyApplication})
}

