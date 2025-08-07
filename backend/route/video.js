import express from "express";
import { verifyToken } from "../verifyToke.js";
import { addVideo, addView, deleteVideo, getVideo, random, subscribed, TrendingVideo, updateVideo, search, tags } from "../controller/video.js";
const videoRouter = express.Router()

videoRouter.post("/addVideo",verifyToken, addVideo)
videoRouter.put("/updateVideo/:id", verifyToken, updateVideo)
videoRouter.delete("/deleteVideo/:id", verifyToken, deleteVideo)
videoRouter.get("/find/:id", getVideo)
videoRouter.get("/trend/:id", TrendingVideo)
videoRouter.get("/addview/:id", addView)
videoRouter.get("/random/:id", random)
videoRouter.get("/search/:id", search)
videoRouter.get("/tags/:id", tags)
videoRouter.get("/subscribed/:id",verifyToken, subscribed)
export default videoRouter
