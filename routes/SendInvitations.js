import { sendEmail } from "../utils/senderEmail.js";
import { getInvitationEmail } from "../utils/emailTemplates.js";
import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";

const router = express.Router();
const prisma = new PrismaClient();
router.post("/project/:id/invite", authenticate, async (req, res) => {
    const { emails } = req.body;
    const projectId = Number(req.params.id);
    const leaderId = req.user.id;

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (project.leader_id !== leaderId) {
        return res.status(403).json({ error: "Not authorized" });
    }

    const sender = await prisma.users.findUnique({ where: { id: leaderId } });
    const results = [];

    for (const email of emails) {
        try {
            const user = await prisma.users.findUnique({ where: { email } });
            if (!user) {
                results.push({ email, status: "failed", error: "User not found" });
                continue;
            }


            const existingInvitation = await prisma.invitation.findFirst({
                where: {
                    project_id: projectId,
                    receiver_id: user.id,
                    status: {
                        in: ["PENDING", "pending", "ACCEPTED", "accepted"]
                    }
                }
            });

            if (existingInvitation) {
                results.push({ email, status: "skipped", error: "User already has a pending or accepted invitation" });
                continue;
            }

            const invitation = await prisma.invitation.create({
                data: {
                    project_id: projectId,
                    sender_id: leaderId,
                    receiver_id: user.id,
                    status: "PENDING",
                },
            });

            const acceptLink = `http://localhost:5173/accept/${invitation.id}`;
            const emailHtml = getInvitationEmail({
                projectName: project.name,
                senderName: sender.full_name,
                acceptLink
            });

            await sendEmail({
                to: email,
                subject: `You're invited to join "${project.name}"!`,
                html: emailHtml
            });

            results.push({ email, status: "sent" });
        } catch (err) {
            results.push({ email, status: "failed", error: err.message });
        }
    }

    res.json({ message: "Invitations processed", results });
});
export default router;