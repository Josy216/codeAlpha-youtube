import express from "express";
import { signin, signup } from "../controller/auth.js";
const authRouter = express.Router()
//sign up
authRouter.post("/signup", signup)
//sign in
authRouter.post("/signin", signin)
//google sign in
// authRouter.post("/google", google)

export default authRouter
