import express from "express"
import bodyParser from "body-parser";
import { PrismaClient } from "@prisma/client";
import registerRouter from "./routes/register.js";
import loginRouter from "./routes/login.js";
import cors from "cors";
const app = express()
const port = 3000

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json())
app.use(express.static("public"));
app.use(cors());
app.use("/api", registerRouter);
app.use("/api", loginRouter);

app.listen(port, () => {
    console.log(`server listen in port ${port}`)
})