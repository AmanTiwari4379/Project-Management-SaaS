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

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser  = await User.findOne({
            email: normalizedEmail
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
            email: normalizedEmail,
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

export const loginUser = async (req, res) => {
    try {
        //console.log("Request body:", req.body);
        
        const {email, password} = req.body;

        //Check input
        if (!email || !password){
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        //Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        //Find user in the database
        const user = await User.findOne({
            email: normalizedEmail
        });

        //console.log("User found:", Boolean(user));
        

        if (!user){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        //Compare password with stored hash
        const passwordValidation = await bcrypt.compare(
            password,
            user.password
        );

        //console.log("Password valid:", passwordValidation);
        

        if (!passwordValidation){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        //Check jwt secret
        if (!process.env.JWT_SECRET){
            throw new Error("JWT_SECRET is not configured");
        }

        //Generate jwt token
        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );

        //Success response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error){
        console.error("Login error:", error);
        
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getCurrentUser = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: req.user
    });
};