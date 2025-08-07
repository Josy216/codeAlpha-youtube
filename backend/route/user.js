import express from "express";
import {  update, deleteUser, getUser, getAllUsers, subscribe, unsubscribe, like, dislike } from "../controller/user.js";
import { verifyToken } from "../verifyToke.js";
const userRouter = express.Router()


//update user
userRouter.put("/update/:id", verifyToken, update)

//delete user
userRouter.delete("/delete/:id", verifyToken, deleteUser)

//get user
userRouter.get("/get/:id", getUser  )

//get all users
userRouter.get("/getAll", getAllUsers)

// subscribe to a user
userRouter.put("/subscribe/:id",verifyToken, subscribe)

//unsubscribe from a user
userRouter.put("/unsubscribe/:id", verifyToken, unsubscribe)

//like a video
userRouter.put("/like/:videoId", verifyToken, like)

//dislike a video
userRouter.put("/dislike/:videoId",verifyToken, dislike)


export default userRouter   
