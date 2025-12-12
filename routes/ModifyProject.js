import express from "express";
import { PrismaClient } from "@prisma/client";
import authenticate from "../middleware/authValidation.js";

import multer from "multer";
import path from "path";
const router = express.Router();
const prisma = new PrismaClient();
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/projects');
    },
    filename: (req, file, cb) => {

        const uniqueName = `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});


const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only images are allowed'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
});
router.put("/project/:id", authenticate, upload.single('image_url'), async (req, res) => {
    const projectId = Number(req.params.id);
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (project.leader_id !== req.user.id) {
        return res.status(403).json({ error: "Not authorized" });
    }
    if (!project) {
        return res.status(404).json({ error: "Project not found" });
    }
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/projects/${req.file.filename}`;
    const { name, due_date, tag } = req.body;

    const newProject = await prisma.project.update({
        where: {
            id: projectId
        },
        data: {
            name: name || project.name,
            image_url: imageUrl || project.image_url,
            due_date: new Date(due_date) || project.due_date,
            tag: tag || project.tag
        }
    });
    res.status(201).json({ projectId: projectId });

});
export default router;