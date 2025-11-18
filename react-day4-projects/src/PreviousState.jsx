import {useState, useEffect, useRef} from "react";

function PreviousState(){
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount((prevCount) => prevCount + 1);
    };  
    return(
        <div>
            <h1>Previous State Example</h1> 
            <p>Count: {count}</p>
            <button onClick={handleIncrement}>Increment</button>
        </div>
    );  
}
export default PreviousState;