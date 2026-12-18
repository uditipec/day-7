const { default: mongoose } = require("mongoose")
const mongooose = require("mongoose")

const noteSchema = new  mongoose.Schema({
    title : String,
    description: String,
}) 
 const noteModel =  mongoose.model("notes",noteSchema) 

module.exports=noteModel 