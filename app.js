import "dotenv/config";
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
import getUserEmailRouter from "./routes/getUserEmail.js";
import addTasksRouter from "./routes/addTasks.js";
import getTasksRouter from "./routes/getTasks.js";
import updateStatusTaskRouter from "./routes/updateStatusTask.js";
import modifyProjectRouter from "./routes/ModifyProject.js";
import updateTaskRouter from "./routes/updateTask.js";
import testEmailRouter from "./routes/testEmail.js";
import AiprojectRouter from "./routes/Aiproject.js";
import AiTasksRouter from "./routes/AiTasks.js";
import SaveRoadmapRouter from "./routes/SaveRoadmap.js";
import getRoadmapsRouter from "./routes/getRoadmaps.js";

import cors from "cors";
import path from 'path';
import http from "http";
import { Server } from "socket.io";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const port = 3000
export const prisma = new PrismaClient()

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
const onlineUsers = new Map();
io.use(socketAuth);
io.on("connection", (socket) => {
    const userId = socket.user;
    onlineUsers.set(userId, socket.id);
    io.emit('userOnline', { userId });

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

    socket.on('getOnlineMembers', async (projectId, callback) => {


        const projectMembers = await prisma.project_member.findMany({
            where: { project_id: projectId },
            select: { user_id: true }
        });


        const project = await prisma.project.findUnique({
            where: { id: projectId },
            select: { leader_id: true }
        });


        const memberIds = [
            project.leader_id,
            ...projectMembers.map(m => m.user_id)
        ];


        const onlineMemberIds = memberIds.filter(id => onlineUsers.has(id));

        callback(onlineMemberIds);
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
        const projectMembers = await prisma.project_member.findMany({
            where: { project_id: projectId },
            select: { user_id: true }
        });
        const project2 = await prisma.project.findUnique({
            where: { id: projectId },
            select: { leader_id: true }
        });

        const memberIds = [project2.leader_id, ...projectMembers.map(m => m.user_id)];


        memberIds.forEach(memberId => {
            if (memberId !== socket.user) {
                io.to(`user:${memberId}`).emit('chatNotification', { projectId });
            }
        });
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
        onlineUsers.delete(socket.user);
        io.emit('userOffline', { userId: socket.user });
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
app.use("/api", getUserEmailRouter);
app.use("/api", addTasksRouter);
app.use("/api", getTasksRouter);
app.use("/api", updateStatusTaskRouter);
app.use("/api", modifyProjectRouter);
app.use("/api", updateTaskRouter);
app.use("/api", testEmailRouter);
app.use("/ai", AiprojectRouter);
app.use("/ai", AiTasksRouter);
app.use("/api", SaveRoadmapRouter);
app.use("/api", getRoadmapsRouter);
server.listen(port, () => {
    console.log(`server listen in port ${port}`)
})