import {Router} from 'express';
import {createNoteController} from '../controller/notes.controller.js'

const router = Router();

router.post('/', createNoteController);

export default router;