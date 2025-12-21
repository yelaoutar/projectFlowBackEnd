import express from "express";
import { prisma } from "../app.js";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();

router.get("/get-roadmaps/:user_id", authenticate, async (req, res) => {
    const { user_id } = req.params;

    const roadmaps = await prisma.roadmap.findMany({
        where: { user_id: Number(user_id) },
    });

    res.json(roadmaps);
});

export default router;

