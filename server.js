const express = require("express");
const app = express();

app.use(express.json());

const errorHandler = require("./middlewares/errorMiddleware");
const noteRouter = require("./routes/noteRoute");
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://win297402_db_user:axUYaAtf0l3DRFrP@totoapi.fwoylnr.mongodb.net/")
.then(()=>{console.log("Connected")})
.catch(()=>{console.log("failled")});

app.use("/notes", noteRouter);

app.use(errorHandler);


app.listen(3000, ()=>{
    console.log("server started!");
});