import mongoose from "mongoose";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { errorHandler, sendResponse } from "../errorHandler.js";
dotenv.config();

export const signup = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log("User already exists");
            return sendResponse(res, 400, "User already exists");
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({ name, email, password: hashedPassword });

        // Generate JWT token with expiration
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" } // or "1h", "30m", etc.
        );

        // Exclude password from the response
        const { password: _, ...userWithoutPassword } = user.toObject();

        return sendResponse(res, 201, "User created successfully", { user: userWithoutPassword, token });

        console.log("User created:", userWithoutPassword);
    } catch (error) {
        return errorHandler(res, 500, error.message);
    }
};
  

//signin 
export const signin = async (req, res) => {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
        console.log("Email and password are required");
        return sendResponse(res, 400, "Email and password are required");
    }
    
    try {
        const user = await User.findOne({ email });
        if (!user) {
            console.log("User not found");
            return sendResponse(res, 404, "User not found");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            console.log("Invalid password");
            return sendResponse(res, 401, "Invalid password");
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // Fix variable naming conflict by using different name
        const {password: userPassword, ...userWithoutPassword} = user._doc;
        
        res.cookie("token", token, {
            httpOnly: true,
            // secure: process.env.NODE_ENV === "production" ? true : false,
            // sameSite: "strict",
            // maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        }).status(200).json({user: userWithoutPassword, token});
        
        console.log("User signed in:", userWithoutPassword);
    } catch (error) {
        console.log("Signin error:", error);
        return errorHandler(res, 500, error.message);
    }
};

