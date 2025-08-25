//import swagger
import swaggerJS from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
//secutrity package
import helmet from 'helmet'
import xss from 'xss-clean'
import ExpressMongoSanitize from 'express-mongo-sanitize'
//import packages
import express from 'express'
import dotenv from 'dotenv'
import colors from 'colors'
import cors from 'cors'
import morgan from 'morgan'
import 'express-async-errors'
//import mongose connection
import connectdb from './config/db.js'
//import router and controller
import testRouter from './router/testRouter.js'
import authRouter from './router/authRouter.js'
import updateRouter from './router/updateRouter.js'
import jobRouter from './router/jobRouter.js'
//middleware import
import errorMiddleware from './middleware/errorMiddleware.js'

//config
dotenv.config({path:'./config/.env'})

//mongodb connection
connectdb()

//swagger api config
const options={
   definition:{
    openapi:'3.0.4',
    info:{
    title:'Job Portal Application',
    description:'Node Expressjs Job Portal Application'
    },
    servers:[ {
        url:"http://localhost:5000"
    }]
   },
   apis:['./router/*.js']
}
const spec=swaggerJS(options)

//rest object
const app=express()

//middleware
app.use(helmet())
app.use(xss())
app.use(ExpressMongoSanitize())
app.use(express.json())
app.use(cors())
app.use(morgan('dev'))

//router
app.use('/api/v2/test',testRouter)
app.use('/api/v2/reg',authRouter)
app.use('/api/v2/update',updateRouter)
app.use('/api/v2/job',jobRouter)

//homeroute root
app.use('/api-docs',swaggerUi.serve, swaggerUi.setup(spec))


//validation middleware
app.use(errorMiddleware)

//port
const PORT=process.env.PORT || 5000

//listen
app.listen(PORT,()=>{
    console.log(`node server is running in ${process.env.DEV_MODE} on port ${5000}`.bgGreen.white)
})