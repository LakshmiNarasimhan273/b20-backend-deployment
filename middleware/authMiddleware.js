const jwt = require("jsonwebtoken");

const authMiddleware = (allowedRoles = []) => {
    return (req, res, next) => {
        // Rule - 1 - Request the token from headers
        const authHeaders = req.headers.authorization;
        // Token validation
        if(!authHeaders || !authHeaders.startsWith("Bearer ")){
            return res.status(401).json({message: "Unauthorized: No token provided"});
        }
        // Bearer <- token ->
        // ['Bearer', 'token'] }->
        // token
        const token = authHeaders.split(" ")[1];

        try{
            // Rule - 2 - Decode the JWT token
            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
            req.user = decoded;

            // Rule - 3 - condition for accessing API's
            if(allowedRoles.length === 0){
                return next();
            }

            // Authorization for API
            if(!allowedRoles.includes(decoded.role)){
                return res.status(403).json({message: "Forbidden: 'You don't have access to this api'"});
            }
            next();
        }catch(err){
            return res.status(401).json({message: "Invalid or expired token provided"});
        }
    }
}

module.exports = authMiddleware;