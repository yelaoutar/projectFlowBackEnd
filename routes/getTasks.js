import express from "express";
import { prisma } from "../app.js";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();

router.get("/tasks/:projectId", authenticate, async (req, res) => {
    const projectId = Number(req.params.projectId);
    const tasks = await prisma.tasks.findMany({
        where: {
            project_id: projectId
        }
    });

    res.json(tasks);
});
export default router;