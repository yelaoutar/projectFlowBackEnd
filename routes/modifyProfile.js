import express from "express";
import { PrismaClient } from "@prisma/client";

import authenticate from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();
router.patch("/profile", authenticate, async (req, res) => {
    const { email } = req.user;
    const findUser = await prisma.users.findUnique({
        where: {
            email: email
        }
    });
    if (findUser) {
        const { full_name, major, bio, profile_img } = req.body;
        await prisma.users.update({
            where: {
                email: email
            },
            data: {
                full_name: full_name || findUser.full_name,
                major: major || findUser.major,
                bio: bio || findUser.bio,
                profile_img: profile_img || findUser.profile_img
            }
        });
    }
    res.status(200).json({ message: "Profile updated successfully" });
});

export default router;