import express from "express";
import { prisma } from "../app.js";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();

router.put("/task/status/:taskId", authenticate, async (req, res) => {
    const taskId = Number(req.params.taskId);
    const { status } = req.body;
    const task = await prisma.tasks.update({
        where: { id: taskId },
        data: { status },
    });
    res.json(task);
});
export default router;