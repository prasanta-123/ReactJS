import { Button } from "bootstrap";

const Event =()=>{
    const demo =()=>{
        alert("button was clicked...")
    }
  
    return(

        <div>
            <h1 style={{color:"green"}}>click below to buy the product</h1>
            <button onClick={demo}>buy now</button>
        </div>
    );
}

export default Event;