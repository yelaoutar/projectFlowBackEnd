import express from "express";
import { prisma } from "../app.js";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();

router.post("/save-roadmap", authenticate, async (req, res) => {
    const { roadmap, project_id } = req.body;


    const savedRoadmap = await prisma.roadmap.create({
        data: {
            project_id: Number(project_id),
            user_id: req.user.id,
            data: JSON.stringify(roadmap),
        },
    });

    res.json(savedRoadmap);
});

export default router;
