import express from "express"
import bodyParser from "body-parser";
import { PrismaClient } from "@prisma/client";
import registerRouter from "./routes/register.js";
import loginRouter from "./routes/login.js";
import getProfileRouter from "./routes/getProfile.js";
import modifyProfileRouter from "./routes/modifyProfile.js";
import modifyProfileImageRouter from "./routes/modifyProfileImage.js";
import createProjectRouter from "./routes/CreateProject.js";
import sendInvitationsRouter from "./routes/SendInvitations.js";
import getInvitationRouter from "./routes/GetInvitation.js";
import acceptInvitationRouter from "./routes/acceptInvitation.js";
import getProjectsRouter from "./routes/getProjects.js";
import socketAuth from "./middleware/socketAuth.js";
import modifyTheReadRouter from "./routes/modifyTheRead.js";
import getNotificationsRouter from "./routes/getNotifications.js";
import cors from "cors";
import path from 'path';
import http from "http";
import { Server } from "socket.io";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const port = 3000
const prisma = new PrismaClient()

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors());

const server = http.createServer(app);
export const io = new Server(server, {
    cors: {
        origin: "*",
    },
});
io.use(socketAuth);
io.on("connection", (socket) => {

    console.log(`a user connected to socket.io ${socket.id}`);
    socket.on("joinProject", async ({ projectId }) => {

        const isMember = await prisma.project_member.findFirst({
            where: { project_id: projectId, user_id: socket.user },
        });

        const project = await prisma.project.findUnique({
            where: { id: projectId },
        });

        if (!isMember && project.leader_id !== socket.user) {
            socket.emit("error", "You are not a member of this project");
            return;
        }

        const room = `project:${projectId}`;
        socket.join(room);

        console.log(`User ${socket.user} joined room ${room}`);


        const messages = await prisma.message.findMany({
            where: { project_id: projectId },
            orderBy: { created_at: "asc" },
        });

        socket.emit("loadMessages", messages);
    });

    socket.on("joinUser", () => {
        socket.join(`user:${socket.user}`);
        console.log(`User ${socket.user} joined their personal room`);
    });


    socket.on("sendMessage", async ({ projectId, content }) => {
        console.log(content);
        const isMember = await prisma.project_member.findFirst({
            where: { project_id: projectId, user_id: socket.user },
        });
        const project = await prisma.project.findUnique({ where: { id: projectId } });

        if (!isMember && project.leader_id !== socket.user) {
            return socket.emit("error", "Unauthorized");
        }


        const message = await prisma.message.create({
            data: { project_id: projectId, user_id: socket.user, content },
        });


        io.to(`project:${projectId}`).emit("newMessage", message);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});



















app.use("/api", registerRouter);
app.use("/api", loginRouter);
app.use("/api", getProfileRouter);
app.use("/api", modifyProfileRouter);
app.use("/api", modifyProfileImageRouter);
app.use("/api", createProjectRouter);
app.use("/api", sendInvitationsRouter);
app.use("/api", getInvitationRouter);
app.use("/api", acceptInvitationRouter);
app.use("/api", getProjectsRouter);
app.use("/api", modifyTheReadRouter);
app.use("/api", getNotificationsRouter);
server.listen(port, () => {
    console.log(`server listen in port ${port}`)
})