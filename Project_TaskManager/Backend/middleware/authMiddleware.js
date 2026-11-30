import jwt from 'jsonwebtoken';

export default function authMiddleware(req,res,next){
    try {
        const header = req.headers.authorization;
        if(!header){
            return res.status(401).json({
                message : "Header not found"
            })
        }
        const parts = header.trim().split(/\s+/);
        if(parts.length!==2 || parts[0].toLowerCase()!=="bearer"){
            return res.status(401).json({
                message : "Invalid token format"
            })
        }
        const decoded = jwt.verify(parts[1], process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            message : "Internal server error"
        })
    }
}