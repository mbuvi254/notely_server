    import prisma from "../lib/prisma.js";
    import { type Request, type Response } from "express";

    interface Note {
        id: string;
        userId: string;
        title: string;
        synopsis: string;
        content: string;
        dateCreated: Date;
        lastUpdated: Date;
        isDeleted: boolean;
    }

    export const createNote = async (req: Request, res: Response) => {
        const { title, content, synopsis } = req.body;
         const{userId}=req.params;
        const note = await prisma.note.create({
            data: {
                userId,
                title,
                content,
                synopsis,
                dateCreated: new Date(),
                lastUpdated: new Date(),
                isDeleted: false,
            },
        });
        res.status(201).json(
            {
                message:"Note created successfully",
                data:note
            }
            );
    };


    export const getAllNotes = async (req: Request, res: Response) => {
        try{
        const notes = await prisma.note.findMany();
        res.status(200).json(
            {
                message:"Notes fetched successfully",
                data:notes
            }
            );
        } catch (error) {
            console.error(error);
            res.status(500).json(
                {
                    message:"Failed to fetch notes",
                    error
                }
                );
        }
    };

    export const getNote = async (req: Request, res: Response) => {
        try{
        const {id}=req.params;
        const note = await prisma.note.findUnique({
            where: {
                id,
            },
        });
        res.status(200).json(
            {
                message:"Note fetched successfully",
                data:note
            }
            );
        } catch (error) {
            console.error(error);
            res.status(500).json(
                {
                    message:"Failed to fetch note",
                    error
                }
                );
        }
    };

    export const getUserNotes = async (req: Request, res: Response) => {
        try{
        const {userId}=req.params;
        const notes = await prisma.note.findMany({
            where: {
                userId,
            },
        });
        res.status(200).json(
            {
                message:"Notes fetched successfully",
                data:notes
            }
            );
        } catch (error) {
            console.error(error);
            res.status(500).json(
                {
                    message:"Failed to fetch notes",
                    error
                }
                );
        }
    };