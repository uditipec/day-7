const { mongoose, connect } = require("mongoose")


function ConnecttoDB(){
    mongoose.connect(process.env.MONGO_URI)
        .then(()=>{
            console.log("connected succussfully")
        }) 
    } 

 module.exports = ConnecttoDB   