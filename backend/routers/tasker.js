const express=require("express")
const router=express.Router()
const db=require("../utils/dbpool")
const {apiresult,apiError,apiSuccess}=require("../utils/apiResult")

router.get("/all",(req,resp)=>{
    const sql="select * from tasker"
    db.query(sql,(err,result)=>{
        if(err){
            return resp.send(apiError(err))
        }
        return resp.send(apiSuccess(result))
    })
})

router.post("/post",(req,resp)=>{
    const { task,details,date}=req.body
    const sql="insert into tasker(task,details,date) values(?,?,?);"
    db.query(sql,[task,details,date],(err,result)=>{
        if(err){
            return resp.send(apiError(err))
        }else{
            const sql="select * from tasker"
            db.query(sql,(err,result)=>{
                if(err){
                   return resp.send(apiError(err))
                }
                return resp.send(apiSuccess(result))
            })
        }
    })
})

router.delete("/delete/:id",(req,resp)=>{
    const sql="delete from tasker where taskid = ?"
    db.query(sql,[req.params.id],(err,result)=>{
        if(err){
            return resp.send(apiError(err))
        }else{
            const sql="select * from tasker"
            db.query(sql,(err,result)=>{
                if(err){
                   return resp.send(apiError(err))
                }
                return resp.send(apiSuccess(result))
            })

        }
    })
})
module.exports=router