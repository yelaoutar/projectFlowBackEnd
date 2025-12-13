import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();
router.put("/task/:taskId", authenticate, async (req, res) => {
    const taskId = Number(req.params.taskId);
    const { titre, assigned_to, project_id, priority, tags, deadline, description } = req.body;
    const task = await prisma.tasks.findUnique({ where: { id: taskId } });
    if (!task) return res.status(404).json({ error: "Task not found" });
    const updatedTask = await prisma.tasks.update({ where: { id: taskId }, data: { titre: titre || task.titre, assigned_to: assigned_to || task.assigned_to, project_id: project_id || task.project_id, priority: priority || task.priority, tags: tags || task.tags, deadline: deadline || task.deadline, description: description || task.description } });
    res.json(updatedTask);
});
export default router;