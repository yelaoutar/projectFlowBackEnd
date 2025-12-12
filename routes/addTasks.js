import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();
router.post("/task", authenticate, async (req, res) => {
    const { titre, assigned_to, project_id, priority, tags, deadline, description } = req.body;

    const newTask = await prisma.tasks.create({
        data: {
            titre,
            assigned_to: assigned_to,
            project_id: project_id,
            priority,
            description: description,
            tags,
            deadline: new Date(deadline),
        }
    });
    res.status(201).json({ taskId: newTask.id });
});
export default router;