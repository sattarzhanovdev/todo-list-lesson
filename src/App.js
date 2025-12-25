import React from "react";
import { API } from "./api";
import { useForm } from "react-hook-form";
import './App.css'

function App() {
  const [ tasks, setTasks ] = React.useState(null)
  const [ dep, setDep ] = React.useState(0)

  const {
    register,
    handleSubmit,
    reset
  } = useForm()

  React.useEffect(() => {
    API.getTasks()
      .then(res => {
        const result = res.data && Object.entries(res.data).map(([id, task]) => {
          return {
            id,
            ...task 
          }
        }).reverse()

        setTasks(result)
      })
  }, [dep])


  const addTask = (data) => {
    API.addTask({...data, status: "false"})
      .then(() => setDep(Math.random()))
  }

  const putMark = (taskId, task) => {
    API.putTask(taskId, task)
      .then(() => setDep(Math.random()))
  }

  const deleteTask = (taskId) => {
    API.deleteTask(taskId)
      .then(() => setDep(Math.random()))
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit(e => addTask(e))}>
        <input 
          type="text"
          placeholder="Task title"
          {...register('title')}
        />
        <button>Add</button>
      </form>

      <div className="tasks">
        {
          tasks?.filter(task => task.status === "false").length !== 0 && tasks?.length > 0 ? 
          tasks?.filter(task => task.status === "false").map(task => (
            <div key={task.id} className="task" id={task.status === "true" ? "completed" : "incompleted"}>
              <h3>{task.title}</h3>
              <div>
                <select onChange={(e => putMark(task.id, {title: task.title, status: e.target.value}))}>
                  <option value={false} selected={task.status === "false"}>Incompleted</option>
                  <option value={true} selected={task.status === "true"}>Completed</option>
                </select>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            </div>
          )) : 
          tasks?.filter(task => task.status === "false").length === 0 && tasks?.length > 0 ?
          <h2>Good job!</h2> :
          <h2>No tasks!</h2>
        }
      </div>
    </div>
  )
}

export default App;