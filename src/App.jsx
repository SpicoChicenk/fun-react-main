import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import Task from "./Task";
import "./style.css";
import PlusIcon from "./Plus-Icon";

const App = () => {
  const [toDo, setToDo] = useState("");
  const [taskList, setTaskList] = useState([]);

  // Load Task from Local Storage on Component Mount
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("taskList")) || [];
    setTaskList(savedTasks);
  }, []);
  // Handle Add Task
  const handleAddTask = (event) => {
    // Prevent the page from reloading by default form submittion refreshes page.
    event.preventDefault();

    // Prevent submissions of empty whitespace
    if(toDo.trim() === ""){
      return;
    }

    // Prevent too much tasks added
    if(taskList.length >= 15){
      return;
    }

    const updatedTasks = [...taskList, toDo.trim()];
    setTaskList(updatedTasks);
    localStorage.setItem("taskList", JSON.stringify(updatedTasks));
    setToDo("");
  
  };

  const handleDelete = (taskToDelete) => {
    const filteredTask = taskList.filter((task) => task !== taskToDelete);
    setTaskList(filteredTask);
    localStorage.setItem("taskList", JSON.stringify(filteredTask));
  };

 


  return (
    <div>
      <h1>To-Do List</h1>
      <form onSubmit={handleAddTask}>
        <div className='to-add-list'>
          <input
            type='text'
            name='toAddList'
            minLength="3"
            maxLength='32'
            value={toDo}
            onChange={(event) => setToDo(event.target.value)}
          />
          <button type='submit' className='plus'>
            <PlusIcon />
          </button>

          <select name="task" id="tasks">
            <option value="">All</option>
            {taskList.map((task, index) => 
           <option key={index} value={task}>{task}</option> 
          )
            }
          </select>
        </div>
      </form>

      <table>
        <tbody>
          {taskList.map((task, index) => (
            <Task task={task} key={index} onDone={() => handleDelete(task)} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
