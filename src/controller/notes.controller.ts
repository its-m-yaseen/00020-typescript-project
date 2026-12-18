import type {NextFunction, Request, Response} from 'express'
import { Note } from '../types/note.type.js';
import NoteDao from '../dao/note.dao.js'
import sendResponse from '../utils/response.utils.js'

export async function createNoteController(req:Request<{},{},Note>, res:Response) {

    const {title, content} = req.body;

    const newNote = await NoteDao.createNote({title, content});

    sendResponse(res, 201, "Note create successfully", newNote);

    return 
}


export async function listAllNotes(req:Request, res:Response){


    const noteData = await NoteDao.listNotes();

    sendResponse(res, 200, "Notes Fetched Successfully", noteData);
}

export async function getNoteController(req:Request<{id:string},{},{}>, res:Response) {
    
    const {id} = req.params;

    const note = await NoteDao.getNoteById(id);

    if(!note){
        sendResponse(res, 404, "Note note found")
        return
    }

    sendResponse(res, 200, "Note retrieved successfully", note);
};

export async function updateNoteController(req:Request<{id:string},{},Note>, res:Response) {
    
    const {id} = req.params;
    
    const {title, content} = req.body;

    const note = await NoteDao.updateNote(id, {
        title,
        content
    });

    if(!note){
        sendResponse(res, 404, "Note note found")
        return
    }

    sendResponse(res, 200, "Note updated successfully", note);
};

