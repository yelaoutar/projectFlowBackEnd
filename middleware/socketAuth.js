import jwt from "jsonwebtoken";
import env from "dotenv";
env.config();
export default function socketAuth(socket, next) {
    const token = socket.handshake.auth.token;
    if (!token) {
        return next(new Error("Authentication error"));
    }

    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        socket.user = decoded.id;
        next();
    } catch (err) {
        next(new Error("Invalid token"));
    }
};