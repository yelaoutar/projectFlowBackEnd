import express from "express";
import { prisma } from "../app.js";
import aiAuth from "../middleware/authAi.js";
const router = express.Router();

router.get("/projects/:id/tasks", aiAuth, async (req, res) => {
    const projectId = Number(req.params.id);

    const tasks = await prisma.tasks.findMany({
        where: { project_id: projectId },
        select: {
            id: true,
            titre: true,
            description: true,
            priority: true,
            tags: true,

            deadline: true,
        }
    });

    res.json(tasks);
});


export default router;
