import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();
router.get("/notifications", authenticate, async (req, res) => {
    const userId = req.user.id;
    const notifications = await prisma.notifications.findMany({
        where: { user_id: userId },
        orderBy: { created_at: "desc" },
        include: {
            project: {
                select: { id: true, name: true, image_url: true },
            },
        },
    });

    res.json(notifications);
});
export default router;