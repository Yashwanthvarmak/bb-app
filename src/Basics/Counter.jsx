
import { useState } from "react"
export default function Counter() {
const [count, setCount] = useState(0)
if(count === 10 ) {
    
}

return(<div>
    <h1>{count}</h1>
    <button onClick={() => setCount(count - 1)} disabled={count === 0}>Decrement</button>
    <button onClick={() => setCount(0)} >reset</button>
   <button onClick={() => setCount(count + 1)} disabled={count === 10} >Increment</button>
   {count === 10 && <p>MAX REACHED</p> }


</div>)



}