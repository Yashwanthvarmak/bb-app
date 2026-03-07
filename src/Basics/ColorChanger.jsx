import { useState } from "react"

export default function ColorChanger() {
const colors = ["red", "blue", "green"]

const [colorIndex, SetColorIndex] = useState(0)
const [selectedColor, setSelectedColor] = useState("")
const colorHandler = (evt) => {
    setSelectedColor(evt.target.value);
    document.body.style.backgroundColor = evt.target.value;
}
const [imageWidth, setImageWidth] = useState(5);
const table = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];



    return(
        
        <div> 
            <div>
                {table.map((i) =><span> {imageWidth} x {i} = {imageWidth * i} <br /></span> )}
              


            </div>
            <input type="number" onChange={(e) => setImageWidth(parseInt(e.target.value))}/>
            <img src="./assets/images/logo.png" style={{width:imageWidth}}    />

            <p>You selected:{selectedColor} </p>
            <input type="color" onChange={colorHandler}/>
            <button style={{backgroundColor:selectedColor}} 
                    onClick={() => SetColorIndex((colorIndex+1) % colors.length)}>
           <h1>
            Click To Change The Color
           </h1>
           </button>
        </div>
    )
}

