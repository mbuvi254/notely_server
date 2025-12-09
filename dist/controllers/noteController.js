import prisma from "../lib/prisma.js";
export const createNote = async (req, res) => {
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
export const getAllNotes = async (req, res) => {
    try {
        const notes = await prisma.note.findMany({});
        res.json(notes);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch notes" });
    }
};
//# sourceMappingURL=noteController.js.map