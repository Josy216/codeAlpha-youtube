import Video from "../models/video.js";
import { errorHandler } from "../errorHandler.js";
import User from "../models/user.js";
export const addVideo = async (req, res) => {
    const newVideo = new Video({
        userId: req.user.id,
        ...req.body
    })
    try {
        const video = await newVideo.save()
        return res.status(201).json(video)
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const updateVideo = async (req, res) => {
    try {
        const video = await Video.findByIdAndUpdate(req.params.id)
        if(!video){
            return errorHandler(res, 404, "Video not found")
        }

        if(video.userId == req.user.id){
            const updatedVideo = await Video.findByIdAndUpdate(req.params.id, {
                $set: req.body
            }, { new: true })
            return res.status(200).json(updatedVideo)
        }else{
            return errorHandler(res, 403, "You can update only your video")
        }
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const deleteVideo = async (req, res) => {
    try {
        const video = await Video.findByIdAndDelete(req.params.id)
        if(!video){
            return errorHandler(res, 404, "Video not found")
        }
        if(video.userId == req.user.id){
            return res.status(200).json(video)
        }else{
            return errorHandler(res, 403, "You can delete only your video")
        }
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const getVideo = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id)
        if(!video){
            return errorHandler(res, 404, "Video not found")
        }
        return res.status(200).json(video)
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const TrendingVideo = async (req, res) => {
    try {
        const video = await Video.find().sort({ views: -1 })
        return res.status(200).json(video)
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const random = async (req, res) => {
    try {
        const video = await Video.aggregate([
            { $sample: { size: 40 } }
        ])
        return res.status(200).json(video)
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const subscribed = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
        const subscribedUsers = user.subscribeUsers
        const videos = await Promise.all(
            subscribedUsers.map((id) => Video.findById(id))
        )
        return res.status(200).json(videos.flat().sort((a, b) => b.createdAt - a.createdAt))
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const addView = async (req, res) => {
    try {
         await Video.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
        return res.status(200).json("Video views updated successfully")
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const search = async (req, res) => {
    const query = req.query.q
    try {
        const video = await Video.find({ title: { $regex: query, $options: "i" } }).limit(40)  
        return res.status(200).json(video)
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}

export const tags = async (req, res) => {
    const tags = req.query.tags.split(",")      
    try {
        const video = await Video.find({ tags: { $in: tags } }).limit(20)
        return res.status(200).json(video)
    } catch (error) {
        errorHandler(res, 500, error.message)
    }
}


