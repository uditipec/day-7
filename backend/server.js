require("dotenv").config()
const app = require("./src/app");
const ConnecttoDB = require("./src/config/database")

ConnecttoDB();
app.listen(3000,()=>{
    console.log("port about to starting...")
}) 


module.exports=app;