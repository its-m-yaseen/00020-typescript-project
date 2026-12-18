import {Router} from 'express';
import {createNoteController, listAllNotes, getNoteController, updateNoteController} from '../controller/notes.controller.js'
import {asyncHandler} from '../utils/error.utils.js';

const router = Router();

router.post('/', asyncHandler(createNoteController));


router.get('/', asyncHandler(listAllNotes))

router.get('/:id',asyncHandler<{id:string}>(getNoteController))

router.patch('/:id',asyncHandler<{id:string}>(updateNoteController))

export default router;