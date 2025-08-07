import Comment from "../models/comment.js";
import Video from "../models/video.js";
export const addComment = async (req, res) => {

    const comment = new Comment({
        userId: req.user.id,
        ...req.body
    })
    try {
        const savedComment = await comment.save()
        return res.status(200).json(savedComment)
    } catch (error) {
        return res.status(500).json(error)
    }
}

export const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id)
        const video = await Video.findById(req.params.id)
        if(!comment){
            return res.status(404).json("Comment not found")
        }
        if(comment.userId == req.user.id || video.userId == req.user.id){
            await comment.findByIdAndDelete(req.params.id)
            return res.status(200).json({message: "Comment deleted successfully"})
        }else{
            return res.status(403).json("You can delete only your comment")
        }
    } catch (error) {
        return res.status(500).json(error)
    }
}

export const updateComment = async (req, res) => {
    try {
        const comment = await Comment.findByIdAndUpdate(req.params.id, {
            $set: req.body
        }, { new: true })
        return res.status(200).json(comment)
    } catch (error) {
        return res.status(500).json(error)
    }
}

export const getComment = async (req, res) => {
    try {
        const comments = await Comment.find({ videoId: req.params.videoId })
        return res.status(200).json(comments)
    } catch (error) {
        return res.status(500).json(error)
    }
}
