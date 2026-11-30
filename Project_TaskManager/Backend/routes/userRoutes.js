import User from '../models/User.js';
import authMiddleware from '../middleware/authMiddleware.js';  
import express from 'express';

const router = express.Router();

router.get('/me', authMiddleware, async(req,res)=>{
    try {
        const user = await User.findById(req.user.userId).select('-password');
        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
        }
        return res.status(200).json({
            user
        })
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            message : "Invalid user ID"
        })
    }
})

export default router;