import User from "../models/user.js";
import Video from "../models/video.js";
export const update = async (req, res, next) => {
    if(req.params.id == req.user.id){
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, {
            $set: req.body
        }, { new: true })
        return res.status(200).json(updatedUser)
        } catch (error) {
        next(errorHandler(res, 500, error.message))
    }
    }else{
        return res.status(403).json({ message: "You can update only your account" })
    }
}

export const deleteUser = async (req, res, next) => {
    if(req.params.id == req.user.id){
        try {
            await User.findByIdAndDelete(req.params.id)
            return res.status(200).json({message: "User deleted successfully"})
            } catch (error) {
            next(errorHandler(res, 500, error.message))
        }
        }else{
            return res.status(403).json({ message: "You can delete only your account" })
        }
}

export const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
        return res.status(200).json(user)
        } catch (error) {
        next(errorHandler(res, 500, error.message))
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        return res.status(200).json(users)
        } catch (error) {
        next(errorHandler(res, 500, error.message))
    }
}

export const subscribe = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, {
            $push: { subscribeUsers: req.params.id }
        })
       await User.findByIdAndUpdate(req.user.id, {
            $inc: { subscribers: 1 }
        })
        return res.status(200).json({message: "Subscribed successfully"})
        } catch (error) {
        next(errorHandler(res, 500, error.message))
    }
}

export const unsubscribe = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, {
            $pull: { subscribeUsers: req.params.id }
        })
        await User.findByIdAndUpdate(req.user.id, {
            $inc: { subscribers: -1 }
        })
        return res.status(200).json({message: "Unsubscribed successfully"})
        } catch (error) {
        next(errorHandler(res, 500, error.message))
    }
}

export const like = async (req, res) => {
    const id = req.user.id;
    const videoId = req.params.videoId;
    try {
        await Video.findByIdAndUpdate(videoId, {
            $addToSet: { likes: id },
            $pull: { dislikes: id }
        })  
        return res.status(200).json({message: "your like was added successfully"})
        } catch (error) {
        next(errorHandler(res, 500, error.message))
    }
}

export const dislike = async (req, res) => {
    const id = req.user.id;
    const videoId = req.params.videoId;
    try {
        await Video.findByIdAndUpdate(videoId, {
            $addToSet: { dislikes: id },
            $pull: { likes: id }
        })
        return res.status(200).json({message: "your dislike was added successfully"})
        } catch (error) {
        next(errorHandler(res, 500, error.message))
    }
}





