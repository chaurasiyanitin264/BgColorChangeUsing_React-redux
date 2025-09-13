import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ColorChange } from "./bgSlice";

const App=()=>{
  const [input,setInput]=useState("");
  const mydata=useSelector((state)=>state.clr.bgclr);
  const dispatch=useDispatch();
  return(
    <>
    <input type="text" value={input} onChange={(e)=>{setInput(e.target.value)}}/>
    <button onClick={dispatch(ColorChange(input))}>submit</button>
    <div style={{height:"200px",width:"200px",backgroundColor:mydata}}>

    </div>
    </>
  )
}
export default App;