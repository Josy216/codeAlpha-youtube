import mongoose from 'mongoose'

const videoSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    imgurl: {
        type: String,
        required: true
    },
    videourl: {
        type: String,
        required: true
    },
    tags: {
        type: [String],
        default: []
    },
    views: {
        type: Number,
        default: []
    },
    likes: {
        type: [String],
        default: []
    },
    dislikes: {
        type: [String],
        default: []
    }
},
{
    timestamps: true
})

const Video = mongoose.model('Video', videoSchema) 
export default Video 