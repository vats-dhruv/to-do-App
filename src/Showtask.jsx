
import App from './App.jsx'
import './App.css';

export function Showtask({ taskList, deltask, complete }) {



  return (
    <>
      <ul>
        {taskList.map((item, index) => <li key={index.id}
        className='task-item'
        style={{
            textDecoration: item.completed ? 'line-through' : 'none',
            color: item.completed ? 'gray' : 'white' 
          }}>{item.text}
           <button onClick={() => deltask(item.id)}>delete</button>
           <button onClick={()=>complete(item.id)}>{item.completed?"undo":"complete"}</button>
           </li>)}

      </ul>
    </>
  );
}
