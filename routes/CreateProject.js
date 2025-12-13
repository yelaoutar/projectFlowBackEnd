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

router.post("/project", authenticate, upload.single('image_url'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No image provided' });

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

        const imageUrl = publicData.publicUrl;

        const { id } = req.user;
        const { name, due_date, tag } = req.body;

        const newProject = await prisma.project.create({
            data: {
                name: name,
                image_url: imageUrl,
                leader_id: id,
                due_date: new Date(due_date),
                tag: tag
            }
        });
        res.status(201).json({ projectId: newProject.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to create project" });
    }
});
export default router;