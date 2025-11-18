import {useState, useEffect, useRef} from "react";

function AutoFocus(){
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    return(
        <div>
            <h1>Auto Focus Input Field</h1>
            <input ref={inputRef} type="text" placeholder="Type something..." />
        </div>
    );  
}
export default AutoFocus;