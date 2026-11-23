
const jwt = require("jsonwebtoken");

const isLoggedIn = async function(req, res, next) {

    try {

        // Get token from Authorization header or browser cookie
        const authHeader = req.headers.authorization || req.headers.Authorization;
        let token = null;

        if (authHeader) {
            token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
        }

        if (!token && req.cookies?.token) {
            token = req.cookies.token;
        }

        // Clean up any enclosing quotes or stringified "undefined"/"null"
        if (typeof token === "string") {
            token = token.replace(/^"(.*)"$/, '$1').trim();
            if (token === "undefined" || token === "null" || token === "") {
                token = null;
            }
        }

        // Check whether token exists
        if (!token) {
            return res.status(401).json({
                message: "Token not found. Please login again."
            });
        }

        // Verify the token and get the data stored inside the token 
        const data = jwt.verify(token, process.env.JWT_SECRET);

        /* data ={
            email:"----",
            _id:"cfsgvhj5678vghbj...",
        } */

        // Store decoded user information
        req.user_info = data;

        // Continue to the controller
        return next();

    } catch (error) {

        console.log("JWT Authentication Error:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token. Please login again."
        });

    }

};

module.exports = isLoggedIn;
