import express, { type Router } from "express";
import { getAllNotes,createNote,getNote,getUserNotes } from "../controllers/noteController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const noteRouter: Router = express.Router();

noteRouter.get("/", verifyToken, getAllNotes);
noteRouter.post("/",verifyToken,createNote)

noteRouter.get("/:id", verifyToken, getNote);
noteRouter.get("/user/:userId", verifyToken, getUserNotes);

export default noteRouter;