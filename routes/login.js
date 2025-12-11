import express from "express";
import { PrismaClient } from "@prisma/client";
import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";
import env from "dotenv";

const router = express.Router();
const prisma = new PrismaClient();
env.config();
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const findUser = await prisma.users.findUnique({
        where: {
            email: email
        }
    });
    if (findUser) {
        bycrypt.compare(password, findUser.password, (err, result) => {
            if (result) {
                const jwtToken = jwt.sign({ id: findUser.id, email: findUser.email }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "1h" });
                res.status(200).json({ token: jwtToken });
            }
            else {
                res.status(400).json({ message: "Invalid password" });
            }
        });
    }
    else {
        res.status(400).json({ message: "User not found" });
    }
});

export default router;