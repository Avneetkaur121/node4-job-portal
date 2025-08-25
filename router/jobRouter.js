import express from 'express'
import userAuth from '../middleware/authMiddleware.js'
import { createJobController, deletejobController, getJobController , statsjobController, updatejobController} from '../controller/jobController.js'


const router=express.Router()

/**
 * @swagger
 * components:
 *   schemas:
 *     Job:
 *       type: object
 *       required:
 *         - company
 *         - position
 *         - status
 *         - workType
 *         - workLocation
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto generated id of the User
 *         company:
 *           type: string
 *           description: company's name
 *         position:
 *           type: string
 *           description: position name
 *         status:
 *           type: string
 *           description: Job status (pending, interview, declined)
 *           enum: [pending, interview, declined]
 *         workType:
 *           type: string
 *           description: Type of work (full-time, part-time, internship, remote)
 *           enum: [full-time, part-time, internship, remote]
 *         workLocation:
 *           type: string
 *           description: workLocation
 *         createdBy:
 *           type: string
 *           description: The user who created this job (userId)
 *       example:
 *         _id: djnu7vshbqi2187
 *         company: HCL
 *         position: Graphic Designer
 *         status: pending
 *         workType: full-time
 *         workLocation: Mumbai
 *   securitySchemes:  
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * tags:
 *  name:Jobs
 *  description:Jobs apis
 */


/** 
 * @swagger
 * /api/v2/job/create-job:
 *   post:
 *     summary: Create a new job
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Job'
 *     responses:
 *       201:
 *         description: Job created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Job'
 *                
 */

/**
 * @swagger
 * /api/v2/job/get-job:
 *   get: 
 *     summary: Get all jobs
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters: 
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filter jobs by status (optional)
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search keyword (optional)
 *     responses:
 *       200:
 *          description: get jobs successfully
 *          content:
 *            application/json:
 *              type: array
 *              items:
 *                $ref: '#/components/schemas/Job'
 */
/** 
 @swagger
 * /api/v2/job/update-job/{id}:
 *   patch:
 *     summary: update  job
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Job ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Job'
 *     responses:
 *       200:
 *         description: Jobs updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Job'
 */
 
/** 
 @swagger
 * /api/v2/job/delete-job/{id}:
 *   delete:
 *     summary: delete job
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Job ID
 *     responses:
 *       200:
 *         description: Jobs deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Job'
 */
 
router.post('/create-job',userAuth,createJobController)
router.get('/get-job',userAuth,getJobController)
router.patch('/update-job/:id',userAuth,updatejobController)
router.delete('/delete-job/:id',userAuth,deletejobController)
router.get('/stats-job',userAuth,statsjobController)

export default router