import mongoose from 'mongoose';

export const notesSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    }
});

const Note = mongoose.model("note", notesSchema);

export default Note;