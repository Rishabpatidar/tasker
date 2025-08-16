import axios from "axios"
import { useState,useEffect } from "react"
import "../Routers/Task.css"
const Task=()=>{
    const [data,setData]=useState([])
    const [form,setForm]=useState({task:"",details:"",date:""})
    const api="http://localhost:3000/task/all"
    const getTask=async()=>{
        try{
            const res = await axios.get(api)
            setData(res.data.result)
            console.log(res.data.result)
        }catch(err){
            console.log(err)
            setData([])
        }
    }
    const deletethistask=async(id)=>{
        try{
        const del=`http://localhost:3000/task/delete/${id}`
        const res=await axios.delete(del)
        getTask()
        }catch(err){
            console.log(err)
        }
    }
    const handleSubmit=async(e)=>{
         e.preventDefault()
        try{
            const post="http://localhost:3000/task/post"
            await axios.post(post,form)
            setForm({task:"",details:"",date:""})
            getTask()
        }catch(err){
            console.log(err)
        }

    }
    const handlechange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }

    useEffect(()=>{
        getTask()
    },[])
return (
  <div className="todos-bg-container">
    <div className="todos-content">
      <h1 className="todos-heading">My Task Manager</h1>
      <div className="create-task-heading">Create New Task</div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="todo-user-input"
          name="task"
          value={form.task || ""}
          onChange={handlechange}
          placeholder="What’s the task?"
          required
        />
        <input
          type="text"
          className="todo-user-input"
          name="details"
          value={form.details || ""}
          onChange={handlechange}
          placeholder="Describe it briefly"
          required
        />
        <input
          type="date"
          className="todo-user-input"
          name="date"
          value={form.date || ""}
          onChange={handlechange}
          required
        />
        <button type="submit" className="button">
          + Add Task
        </button>
      </form>
      <div className="todo-items-heading">Your Tasks</div>
      <div className="todo-items-container">
        {Array.isArray(data) && data.length > 0 ? (
          data.map((t) => (
            <div key={t.taskid} className="todo-item-container">
              <div className="d-flex align-items-center">
                <span className="checkbox-label">
                <span className="bolder">{t.task}</span>  : {t.details}
                </span>
              </div>
              <div>
                <button
                  className="btn-done"
                  onClick={() => deletethistask(t.taskid)}
                >
                  Done
                </button>
              
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "#555", marginTop: "30px" }}>
            No tasks found.
          </p>
        )}
      </div>

    </div>
  </div>
);


}
export default Task