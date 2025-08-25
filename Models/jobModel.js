import mongoose from 'mongoose'

const jobSchema= new mongoose.Schema({
    company:{
        type:String,
        required:[true,'company name is required']
    },
    position:{
        type:String,
        required:[true,'position is required']
    },
    status:{
        type:String,
        enum:['pending','interview','reject'],
        default:'reject'
    },
    workType:{
        type:String,
        enum:['full-time','part-time','internship','contract'],
        default:'full-time'
    },
    workLocation:{
        type:String,
        default:"Mumbai",
        required:[true,'workLocation is required']
    },
    createdBy:{
        type: mongoose.Types.ObjectId,
        ref:'User'
    }
},
    {timestamps:true}
)

export default mongoose.model('Job',jobSchema)