const express=require('express')
const app=express()
app.get("/api/ping",(req,res)=>{
res.send("ping pong!");
});
app.listen(3000, () => {
    console.log("Server is runnimg on port 3000");
});