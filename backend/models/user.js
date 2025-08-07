import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true, 
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    img: {
        type: String,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    },
    subscribers: {
        type: Number,
        default: 0
    },
    subscribeUsers: {
        type: [String]
    }
},
{
    timestamps: true
})

const User = mongoose.model('User', userSchema) 
export default User 
