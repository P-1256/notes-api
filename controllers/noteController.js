const asyncH = require("../middlewares/asyncMiddleware");
const Note = require("../models/NoteModel");

exports.getNotes = asyncH(async(req, res)=>{

    const notes = await Note.find();

    if(!notes){
        return res.status(400).json({message:"No notes found!"});
    }
    res.status(200).json(notes);
});

exports.getNoteById = asyncH(async(req, res)=>{

    const note = await Note.findById(req.params.id);

    if(!note){
        return (res.status(400).json({message: "notes tot found!"}));
    };
    res.status(200).json(note);

});

exports.createNote =  asyncH(async(req, res)=>{

    const{title, content} = req.body;

    if(!title || ! content){
        return(res.status(400).json({message: "Fill all fields!"}));
    };

    const note = await Note.create({
        content,
        title
    });

    if(!note){
        return(res.status(404).json({message: "Server Error!"}));
    };

    res.status(200).json(note);
});

exports.updateNote = asyncH(async(req, res)=>{

    const note = await Note.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );
    if(!note){
        return (res.status(400).json({message: "notes not found!"}));
    };

    res.status(200).json({message:"success", note});
});

exports.deleteNote =  asyncH(async(req, res)=>{

    const note = await Note.findByIdAndDelete(req.params.id);

    if(!note){
        return(res.status(400).json({message: "something went wrong!"}));
    }

    res.status(200).json({message: "Note Deleted",note});
});