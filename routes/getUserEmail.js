import express from "express";
import { prisma } from "../app.js";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();

router.get("/users-email", authenticate, async (req, res) => {
    const users = await prisma.users.findMany({
        where: {
            NOT: {
                id: req.user.id
            }
        },
        select: {
            id: true,
            email: true,
            full_name: true,
            profile_img: true
        },
    });

    if (!users) {
        return res.status(404).json({ error: "Users not found" });
    }

    res.json({ users: users });
});
export default router;
