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
router.post("/project", authenticate, upload.single('image_url'), async (req, res) => {
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/projects/${req.file.filename}`;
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

});
export default router;