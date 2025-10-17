import { useRef } from "react";
import App from './App.jsx'
import {Showtask} from './Showtask.jsx'

export function AddTask({onAdd}){
        
        const myref = useRef();

        
        return (
            <>
                <input type="text" ref={myref} />
                <button onClick= {()=>
                    {
                        onAdd(myref.current.value);
                        myref.current.value='';
                    }
                    } >
                        Add
            </button>
            </>
        )
}