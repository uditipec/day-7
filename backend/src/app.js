const express = require("express") 
const noteModel = require("./model/note.model");

const cors = require("cors");
const path = require("path");

const app= express() 
app.use(express.json())
app.use(express.static("./public"))
app.use(cors());


app.post("/api/page", async (req,res)=>{
  const{ title , description } = req.body
  const note =  await noteModel.create({
    title , description
  }) 
  res.status(201).json({
    message:"completed" ,
    note
  }) 
})

app.get("/api/page", async (req,res)=>{
    const  note =  await noteModel.find() 
    res.status(200).json({
        message:"NOTES FEATCH SUCCESSFLLY",
        note
    })
}) 

app.delete("/api/page/:id", async(req,res)=>{ 
    const id = req.params.id
    const note= await  noteModel.findByIdAndDelete(id)
    res.status(200).json({ 
        message:"deleted successfully"

    }) 
}) 
app.patch("/api/page/:id", async(req,res)=>{
    const id = req.params.id;

    const {title, description} = req.body;

    const note = await noteModel.findByIdAndUpdate(
        id,
        {
            title,
            description
        },
        {
            new: true
        }
    );

    res.status(200).json({
        message: "updated successfully",
        note
    });
}); 
app.use("*name",(req,res)=>{ 
  res.sendFile(path.join(__dirname,"..","/public/index.html"))

})

module.exports=app; 