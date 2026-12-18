import { notesSchema } from '../model/notes.model.js';
import type {InferSchemaType, HydratedDocument} from 'mongoose'

export type Note = InferSchemaType<typeof notesSchema>
export type NoteDocument = HydratedDocument<Note>