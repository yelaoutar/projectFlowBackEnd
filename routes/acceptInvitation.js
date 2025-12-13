import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";
import { io } from "../app.js";
import { sendEmail } from "../utils/senderEmail.js";
import { getInvitationAcceptedEmail } from "../utils/emailTemplates.js";

const router = express.Router();
const prisma = new PrismaClient();
router.post("/accept/:id", authenticate, async (req, res) => {
    const invitationId = Number(req.params.id);
    const status = req.body.status;
    const invitation = await prisma.invitation.findUnique({
        where: {
            id: invitationId,
        },
    });
    if (!invitation) {
        return res.status(404).json({ error: "Invitation not found" });
    }

    if (invitation.receiver_id !== req.user.id) {
        return res.status(403).json({ error: "Not authorized to accept this invitation" });
    }
    const updatedInvitation = await prisma.invitation.update({
        where: {
            id: invitationId,
        },
        data: {
            status: status,
        },
    });
    if (status === "ACCEPTED") {
        const project = await prisma.project.findUnique({
            where: {
                id: invitation.project_id,
            },
        });

        const receiver = await prisma.users.findUnique({
            where: {
                id: invitation.receiver_id,
            },
        });

        const receiverMessage = `You joined project "${project.name}" successfully`;
        const leaderMessage = `${receiver.full_name} accepted your invitation to "${project.name}"`;

        await prisma.notifications.create({
            data: {
                user_id: invitation.receiver_id,
                project_id: invitation.project_id,
                message: receiverMessage,
            },
        });

        await prisma.notifications.create({
            data: {
                user_id: project.leader_id,
                project_id: invitation.project_id,
                message: leaderMessage,
            },
        });

        io.to(`user:${invitation.receiver_id}`).emit("notification", {
            message: receiverMessage,
        });

        io.to(`user:${project.leader_id}`).emit("notification", {
            message: leaderMessage,
        });

        await prisma.project_member.create({
            data: {
                project_id: invitation.project_id,
                user_id: invitation.receiver_id,
            },
        });

        // Send welcome email to the receiver
        const joinDate = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        const dashboardLink = `http://localhost:5173/projects/${invitation.project_id}`;

        const emailHtml = getInvitationAcceptedEmail({
            projectName: project.name,
            joinDate,
            dashboardLink
        });

        await sendEmail({
            to: receiver.email,
            subject: `Welcome to ${project.name}!`,
            html: emailHtml
        });
    }
    res.json(updatedInvitation);
});
export default router;