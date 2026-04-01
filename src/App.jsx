import "./App.css";
import { useState } from "react";
function App(){
  const [count,setCount]=useState(0);
function increament(){
  setCount(count+5);
 
}
function decreament(){
  setCount(count-5);
}
return (
  <>
  <h1 className="heading">Today we are making an increament decreament counter</h1>
<p>Ahmad Ali</p>
<h1>{count}</h1>
 <button onClick={increament}>Increment</button>
 <button onClick={decreament}>Decrement</button>
</>
);
}
export default App;