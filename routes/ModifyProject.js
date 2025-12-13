import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";

import multer from "multer";
import path from "path";
import { supabase } from "../utils/supabaseClient.js";

const router = express.Router();
const prisma = new PrismaClient();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (allowedTypes.includes(file.mimetype)) cb(null, true);
        else cb(new Error('Only images are allowed'), false);
    }
});

router.put("/project/:id", authenticate, upload.single('image_url'), async (req, res) => {
    try {
        const projectId = Number(req.params.id);
        const project = await prisma.project.findUnique({ where: { id: projectId } });

        if (!project) {
            return res.status(404).json({ error: "Project not found" });
        }

        if (project.leader_id !== req.user.id) {
            return res.status(403).json({ error: "Not authorized" });
        }

        let imageUrl = null;

        if (req.file) {
            const fileName = `${req.user.id}-${Date.now()}${req.file.originalname}`;
            const { error } = await supabase.storage
                .from('uploads')
                .upload(`projects/${fileName}`, req.file.buffer, {
                    cacheControl: '3600',
                    upsert: false,
                    contentType: req.file.mimetype,
                });

            if (error) throw error;

            const { data: publicData } = supabase.storage
                .from('uploads')
                .getPublicUrl(`projects/${fileName}`);

            imageUrl = publicData.publicUrl;
        }

        const { name, due_date, tag } = req.body;

        const updatedProject = await prisma.project.update({
            where: {
                id: projectId
            },
            data: {
                name: name || project.name,
                image_url: imageUrl || project.image_url,
                due_date: due_date ? new Date(due_date) : project.due_date,
                tag: tag || project.tag
            }
        });
        res.status(200).json({ projectId: projectId }); // Changed to 200 for update
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to update project" });
    }
});
export default router;