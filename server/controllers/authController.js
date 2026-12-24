import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    try{
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if(password.length < 8){
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        const normalizeEmail = email.trim().toLowerCase();

        const existingUser  = await User.findOne({
            email: normalizeEmail
        });

        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: name.trim(),
            email: normalizeEmail,
            password: hashedPassword
        });

        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );

        return res.status(201).json({
            success: true,
            message: "User registrated successfully",
            token,
             user: {
                id: user._id,
                name: user.name,
                email: user.email
             }
        });
    } catch (error){
        console.error("Registration Error:", error);
        
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};