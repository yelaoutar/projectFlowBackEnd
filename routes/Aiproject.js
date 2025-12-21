import express from "express";
import { prisma } from "../app.js";
import aiAuth from "../middleware/authAi.js";
const router = express.Router();

router.get("/projects/:id", aiAuth, async (req, res) => {
    const projectId = Number(req.params.id);

    const project = await prisma.project.findUnique({
        where: { id: projectId },
        select: {
            id: true,
            name: true,
            created_at: true,
            due_date: true,
        }
    });

    if (!project) {
        return res.status(404).json({ error: "Project not found" });
    }

    res.json(project);
});

export default router;
