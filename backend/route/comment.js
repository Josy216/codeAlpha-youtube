import express from "express";
import { getComment, addComment, updateComment, deleteComment } from "../controller/comments.js";
import { verifyToken } from "../verifyToke.js";
const commentRouter = express.Router()

commentRouter.get("/comment/:videoId", getComment)
commentRouter.post("/comment",verifyToken, addComment)
commentRouter.put("/comment/:id", verifyToken, updateComment)
commentRouter.delete("/comment/:id", verifyToken, deleteComment)

export default commentRouter
