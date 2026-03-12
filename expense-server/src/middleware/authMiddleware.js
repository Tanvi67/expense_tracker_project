const jwt = require('jsonwebtoken');

const authMiddleware = {
    protect: async (request, response, next) => {
        try{
            // Check for token in cookie first, then Authorization header
            let token = request.cookies.jwtToken;
            
            if (!token && request.headers.authorization) {
                // Check for Bearer token
                const authHeader = request.headers.authorization;
                if (authHeader.startsWith('Bearer ')) {
                    token = authHeader.substring(7);
                }
            }
            
            console.log('Token source:', request.cookies.jwtToken ? 'cookie' : 'header');
            
            if (!token) {
                return response.status(401).json({
                    message: 'Unauthorized access'
                });
            }
            try{
            const user = jwt.verify(token, process.env.JWT_SECRET);
            request.user = user;
            next();
            }catch(error){
                return response.status(401).json({
                    message: 'Unauthorized access'
                });
            }
        }catch(error){
            console.log(error);
            response.status(500).json({
                message: 'Internal Server Error'
            }); 
        }
    }
};

module.exports = authMiddleware;