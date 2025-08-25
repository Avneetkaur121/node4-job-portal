import express from "express"
import { testController } from "../controller/testController.js"


//router object
const router = express.Router()

//router
router.post('/test-post',testController)


export default router