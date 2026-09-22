import express from "express";

const app = express();
console.log(app)

app.get("/home",(req,res)=>{
    res.send("welcome from express")
})
const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`server is running on port: ${PORT}`)
})