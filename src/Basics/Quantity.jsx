import { useState } from "react";

export default function Quantity() {

    const [ currentValue, setCurrentValue ] = useState(0);
    
    const increment = () => {
        setCurrentValue(currentValue + 1);
        console.log('increment called - ', currentValue);
    };

    const decrement = () => {
        if(currentValue === 0) return;
        setCurrentValue(currentValue - 1);
        console.log('decrement called - ', currentValue);
    };
        

    return (<>
        <div>
            <button onClick={decrement}>-</button>
            <span>{ currentValue }</span>
            <button onClick={increment}>+</button>
        </div>
    </>)
}