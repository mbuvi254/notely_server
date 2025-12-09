import "dotenv/config";
import cors from "cors";
import express, { type Express, type Request, type Response } from "express";

import noteRouter from "./routes/notesRoutes.js";
import userRouter from "./routes/usersRoutes.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";


const FRONTEND_URL = process.env.FRONTEND_URL ?? "http://localhost:5173";
const app: Express = express();
app.use(express.json());
app.use(cookieParser());



app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use("/users", userRouter);
app.use("/auth", authRouter);
app.use("/notes", noteRouter);

const PORT: number = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
