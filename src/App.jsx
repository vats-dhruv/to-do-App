import { useState, useEffect } from 'react';
import './App.css';
import { AddTask } from './AddTask';
import { Showtask } from './Showtask';

function App() {

  const [task, settask] = useState(() => {
    const savedItems = localStorage.getItem('task');
    return savedItems ? JSON.parse(savedItems) : [];
  });


  useEffect(() => {
    localStorage.setItem('task', JSON.stringify(task));
  }, [task]);


  function addTasks(newtaskText) {
    const newTaskobj ={
      id:Date.now(),
      text: newtaskText,
      completed:false
    }
    if(newTaskobj.text===''){
      return none;
    }else{
      settask([...task, newTaskobj])
    }
    

  }
  
  const deletetask =(idtodelete)=>{
    const updatetask = task.filter(task=>task.id!==idtodelete);
    settask(updatetask)
  }

  const completed = (taskid)=>{
    const updatetask = task.map(task=>task.id===taskid ? {...task, completed: !task.completed}:task);

    settask(updatetask);
  }

  return (
    <>
      <h1>TO-DO APP</h1>
      <div class="taskList">
        <AddTask onAdd={addTasks} />
        <Showtask taskList={task} deltask={deletetask} complete={completed} />
      </div>
    </>
  )
}

export default App
