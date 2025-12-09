import express, { type Router } from "express";
import { getAllNotes } from "../controllers/noteController.js";

const noteRouter: Router = express.Router();

noteRouter.get("/", getAllNotes);

export default noteRouter;