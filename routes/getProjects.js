import express from "express";
import { prisma } from "../app.js";
import authenticate from "../middleware/authValidation.js";
const router = express.Router();

router.get("/projects", authenticate, async (req, res) => {
    const projects = await prisma.project.findMany({
        where: {
            OR: [
                { leader_id: req.user.id },
                {
                    project_member: {
                        some: {
                            user_id: req.user.id
                        }
                    }
                }
            ]
        },
        include: {
            users: {
                select: {
                    id: true,
                    full_name: true,
                    email: true,
                    profile_img: true
                }
            },
            project_member: {
                include: {
                    users: {
                        select: {
                            id: true,
                            full_name: true,
                            email: true,
                            profile_img: true
                        }
                    }
                }
            }
        }
    });

    res.json(projects);
});
export default router;

