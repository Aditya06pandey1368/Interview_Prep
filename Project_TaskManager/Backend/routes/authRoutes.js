import express from 'express';
import validator from 'validator'
import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = express.Router();


router.post('/signup', async(req,res)=>{
    const {name, email ,password} = req.body;
    if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input types"
            });
        }
    const actualName = name.trim();
    const actualEmail = email.trim().toLowerCase();
    if(!actualName || actualName.length<3 || !actualEmail || !password.trim() || password.trim().length<6){
        return res.status(400).json({
            message : "Input is invalid"
        })
    }
    try {
        if(!validator.isEmail(actualEmail)){
            return res.status(401).json({
                message : "Email is invalid"
            })
        }
        const found = await User.findOne({email : actualEmail});
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name : actualName,
            email : actualEmail,
            password : hashedPassword
        })
        res.status(201).json({
            message : "User is created"
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message : "Internal server error"
        })
    }
})


router.post('/login', async(req,res)=>{
    const {email,password} = req.body;
    const actualEmail = email.trim().toLowerCase();
    if(!actualEmail || !password.trim() || password.trim().length<6){
        return res.status(401).json({
            message : "Input is invalid"
        })
    }
    try {
        if(!validator.isEmail(actualEmail)){
            return res.status(400).json({
                message : "Email is invalid"
            })
        }
        const found = await User.findOne({email : actualEmail});
        if (!found) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const isValid = await bcrypt.compare(password, found.email);
        if(!isValid){
            return res.status(401).json({
                message : "Input is invalid"
            })
        }
        const token = jwt.sign(
            {
                userId: found._id.toString(),
                role : found.role
            },
            process.env.JWT_SECRET,
            {expiresIn : "1h"}
        )
        return res.status(200).json({
            message : "Login successfully",
            token
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message : "Internal server error"
        })
    }
})

export default router;