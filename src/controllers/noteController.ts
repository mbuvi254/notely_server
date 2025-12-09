import prisma from "../lib/prisma.js";
import { type Request, type Response } from "express";

interface Note {
    userId: string;
    title: string;
    synopsis: string;
    content: string;
    dateCreated: Date;
    lastUpdated: Date;
    isDeleted: boolean;
}

export const createNote = async (req: Request, res: Response) => {
    const { title, content, synopsis, userId } = req.body;
    const note = await prisma.note.create({
        data: {
            title,
            content,
            synopsis,
            dateCreated: new Date(),
            lastUpdated: new Date(),
            isDeleted: false,
        },
    });
    res.json(note);
};

export const getAllNotes = async (req: Request, res: Response) => {
    try{
    const notes = await prisma.note.findMany({
       
    });
    res.json(notes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch notes" });
    }
};