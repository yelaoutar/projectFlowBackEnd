

import express from "express";
import multer from "multer";
import { PrismaClient } from "@prisma/client";
import authMiddleware from "../middleware/authValidation.js";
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

router.post('/profile/upload-image', authMiddleware, upload.single('profile_img'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No image provided' });
        const fileName = `${req.user.id}-${Date.now()}${req.file.originalname}`;


        const { data, error } = await supabase.storage
            .from('uploads')
            .upload(`profiles/${fileName}`, req.file.buffer, {
                cacheControl: '3600',
                upsert: false,
                contentType: req.file.mimetype,
            });

        if (error) throw error;

        const { data: publicData } = supabase.storage
            .from('uploads')
            .getPublicUrl(`profiles/${fileName}`);

        const publicUrl = publicData.publicUrl;

        console.log(publicUrl);
        const { email } = req.user;
        const findUser = await prisma.users.findUnique({ where: { email } });
        if (!findUser) return res.status(404).json({ message: 'User not found' });

        const updatedUser = await prisma.users.update({
            where: { email },
            data: { profile_img: publicUrl }
        });
        console.log(publicUrl);
        console.log(updatedUser);

        res.status(200).json({
            message: 'Image uploaded successfully',
            profile_img: publicUrl
        });

    } catch (error) {
        res.status(500).json({ message: 'Upload failed', error: error.message });
    }
});

export default router;
