import express from 'express'
import { authController } from './auth.controller'

const router=express.Router()

router.post('/login',authController.loginWithEmail)
router.post('/authGoogle',authController.authWithGoogle)

export const authRouter=router