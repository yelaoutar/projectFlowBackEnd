import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();
router.get("/invitation/:id", authenticate, async (req, res) => {
    const invitationId = Number(req.params.id);
    const invitation = await prisma.invitation.findUnique({
        where: {
            id: invitationId,
        },
    });

    if (!invitation) {
        return res.status(404).json({ error: "Invitation not found" });
    }

    if (invitation.receiver_id !== req.user.id && invitation.sender_id !== req.user.id) {
        return res.status(403).json({ error: "Not authorized to view this invitation" });
    }

    const status = invitation.status?.toUpperCase();
    if (status === "ACCEPTED") {
        return res.status(400).json({ error: "Already accepted" });
    }

    if (status === "DECLINED" || status === "CANCELLED") {
        return res.status(400).json({ error: "Invitation was declined or cancelled" });
    }

    const project = await prisma.project.findUnique({
        where: {
            id: invitation.project_id,
        },
    });

    if (!project) {
        return res.status(404).json({ error: "Project not found" });
    }

    const user = await prisma.users.findUnique({
        where: {
            id: invitation.sender_id,
        },
    });

    if (!user) {
        return res.status(404).json({ error: "Sender not found" });
    }

    res.json({ invitation, project, user });
});
export default router;