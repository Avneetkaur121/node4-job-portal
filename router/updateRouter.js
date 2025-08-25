import express from 'express'
import userAuth from '../middleware/authMiddleware.js'
import { updateController } from '../controller/updateController.js'

const router=express.Router()

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         -  name
 *         -  lastName
 *         -  email
 *         -  password
 *         - location
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto generated id of the user
 *         name:
 *           type: string
 *           description: The user's first name
 *         lastName:
 *           type: string
 *           description: The user's last name
 *         email:
 *           type: string
 *           description: The user's email id
 *         password:
 *           type: string
 *           description: The user's password
 *         location:
 *           type: string
 *           description: The user's location 
 *       example:
 *         _id: djnu7vshbqi2187
 *         name: John
 *         lastName: Doe
 *         email: johndoe@gmail.com
 *         password: 1234567
 *         location: Mumbai
 *   securitySchemes:  
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */
 

/**
 * @swagger
 * tags:
 *  name: Update
 *  description: Updating apis
 */

/**
 * @swagger
 * /api/v2/update/update-user:
 *   patch:
 *     summary: Update user
 *     tags:
 *       - Update
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: User updates successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User' 
 */
router.patch('/update-user',userAuth,updateController)

export default router