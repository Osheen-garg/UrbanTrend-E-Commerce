const connetDb =require("./src/config/db")

const dotenv=require('dotenv')
dotenv.config()
const app=require("./src/app")
connetDb();

const PORT=4000;

app.listen(PORT,()=>{
    console.log("Server is running ")
})