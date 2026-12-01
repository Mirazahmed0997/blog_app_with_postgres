import express from 'express'
import { authController } from './auth.controller'

const router=express.Router()

router.post('/',authController.loginWithEmail)

export const authRouter=router