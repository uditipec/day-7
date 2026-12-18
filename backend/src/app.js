const express = require("express") 
const noteModel = require("./model/note.model");
const app= express() 
app.use(express.json())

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
        message:"deleted successfully",note

    }) 
}) 


app.patch("/api/page/:id" ,async(req,res)=>{
    const id = req.params.id
    const {title} = req.body
    const note = await noteModel.findByIdAndUpdate(id,{title}) 
     res.status(200).json({
        message:"updated successfully ", 
        note     }) 
})
3
module.exports=app;