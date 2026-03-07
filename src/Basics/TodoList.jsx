import { useState } from "react"
export default function TodoList() {
const [listTask, setListTask] = useState([])
const [userInput, setUserInput] = useState("")

    return(
        <div>
      
            <input type="text" value={userInput} onChange={(e)=> setUserInput(e.target.value)}/>
             <button onClick={() => {
                setListTask([...listTask, userInput]) 
                setUserInput("")
                
             }} >Add</button>
           {listTask.map((task, index) => <li key={index}>{task}
            <button onClick={()=>setListTask(listTask.filter((_, i)=> i !== index))}>Delete</button><br />
            
           </li>)}

        </div>
    )
}