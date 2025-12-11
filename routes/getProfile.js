import express from "express";
import { PrismaClient } from "@prisma/client";

import authenticate from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();
router.get("/profile", authenticate, async (req, res) => {
    const { email } = req.user;
    const findUser = await prisma.users.findUnique({
        where: {
            email: email
        }
    });
    delete findUser.password;
    res.status(200).json(findUser);
});

export default router;