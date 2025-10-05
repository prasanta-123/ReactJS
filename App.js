import {useState}from "react";

function App() {
  const [data,setdata] = useState("welcome");
  const clickHandler=()=>{
    setdata("thank u");
    console.log(setdata);
  }  
  return (
   
   <>
   <h1>{data}</h1>
   <button onClick={clickHandler}>subscribe</button>
   </>
    
  );
}

export default App;
