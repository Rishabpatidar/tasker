const express=require("express")
const app=express()
const cors=require("cors")
app.use(express.json())
const tasker=require("./routers/tasker")
app.use(cors())
app.use("/task",tasker)



app.listen(3000,"0.0.0.0",()=>{
    console.log("done")
})