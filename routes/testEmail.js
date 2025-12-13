import express from "express";
import { sendEmail } from "../utils/senderEmail.js";
const router = express.Router();
router.get("/test-email", async (req, res) => {
    try {
        await sendEmail({
            to: "otaryoussef49@gmail.com",
            subject: "Test email",
            html: "<p>Hello from production!</p>"
        });
        res.send("Email sent");
    } catch (err) {
        res.status(500).send(err.message);
    }
});
export default router;
