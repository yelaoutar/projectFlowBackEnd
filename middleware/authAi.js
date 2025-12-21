export default function aiAuth(req, res, next) {
    const token = req.get("Authorization")

    if (!token || token !== `Bearer ${process.env.AI_SERVICE_TOKEN}`) {
        return res.status(401).json({ error: "Unauthorized AI access", token });
    }

    next();
}
