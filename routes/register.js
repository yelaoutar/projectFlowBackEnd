import express from "express";
import { PrismaClient } from "@prisma/client";
import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";
import env from "dotenv";
const router = express.Router();
const prisma = new PrismaClient();
env.config();
router.post("/register", async (req, res) => {
    const { fullName, email, password, major, bio, profile_img } = req.body;
    const findExistingUser = await prisma.users.findUnique({
        where: {
            email: email
        }
    });
    if (findExistingUser) {
        return res.status(400).json({ message: "User already exists" });
    }
    else {
        bycrypt.hash(password, 10, async (err, hash) => {
            if (err) {
                return res.status(500).json({ message: "Error hashing password" });
            }
            else {

                const newUser = await prisma.users.create({
                    data: {
                        full_name: fullName,
                        email: email,
                        password: hash,
                        major: major || null,
                        bio: bio || null,
                        profile_img: profile_img || null
                    }
                });
                const jwtToken = jwt.sign({ id: newUser.id, email: newUser.email }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "1h" });
                res.status(201).json({ token: jwtToken });
            }
        });
    }

});

export default router;