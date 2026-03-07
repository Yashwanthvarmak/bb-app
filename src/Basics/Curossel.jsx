import { useState } from "react";
import "./styles.css";
export default function Curossel({
    data
}) {
    const [index, setIndex] = useState(0);
    const leftHandler = () => {
        if(index === 0 ) {
            setIndex(data.length - 1);
            return;
        }
        setIndex(index - 1)
    };
    const rightHandler = () => {
        if(index === data.length - 1) {
                setIndex(0);
                return;
        }
        setIndex(index + 1)
    };
    

    
    return(
        <div className="slide">
            <button onClick={ leftHandler } className="leftButton">{"<"}</button>
            <img src={ data[index].image } className="image"/>
            <button onClick={ rightHandler } className="rightButton"> {">"} </button>
        </div>
    )
}