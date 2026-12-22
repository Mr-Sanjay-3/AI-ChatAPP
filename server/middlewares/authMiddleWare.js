import jwt from 'jsonwebtoken';


 const verifyToken =(req,res,next)=>{
    try {
         const authHeader = req.headers.authorization;


        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success:false,
                message:"Access denied. Token required"

            })};
        
            const token = authHeader.split(" ")[1];
            // Verify
            const decode = jwt.verify(
                token,
                process.env.JWT_SECRET

            )
            req.user = decode;
                console.log("JWT verified successfully");

            return next()
        
    } catch (error) {
 return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });        
    }
}

export default verifyToken