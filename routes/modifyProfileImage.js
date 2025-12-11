// routes/profile.js (or wherever your routes are)
import express from "express";
import multer from "multer";
import path from "path";
import { PrismaClient } from "@prisma/client";
import authMiddleware from "../middleware/authValidation.js";
const router = express.Router();
const prisma = new PrismaClient();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/profiles');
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


router.post('/profile/upload-image', authMiddleware, upload.single('profile_img'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image provided' });
        }


        const imageUrl = `${req.protocol}://${req.get('host')}/uploads/profiles/${req.file.filename}`;


        const { email } = req.user;
        const findUser = await prisma.users.findUnique({
            where: {
                email: email
            }
        });
        if (!findUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        await prisma.users.update({
            where: {
                email: email
            },
            data: {
                profile_img: imageUrl
            }
        });

        res.status(200).json({
            message: 'Image uploaded successfully',
            profile_img: imageUrl
        });
    } catch (error) {
        res.status(500).json({ message: 'Upload failed', error: error.message });
    }
});

export default router;