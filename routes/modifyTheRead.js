import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();


router.put("/notifications/read-all", authenticate, async (req, res) => {
    const userId = req.user.id;
    await prisma.notifications.updateMany({
        where: { user_id: userId, is_read: false },
        data: { is_read: true },
    });

    res.json({ message: "All notifications marked as read" });
});
export default router;
