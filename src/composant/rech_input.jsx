import { useState } from "react";

function Recherch(props) {
  const [val,setval] = useState("")
  return (
    <div>
      <input 
      type="text" 
      value={val}
      onChange={(e)=>setval(e.target.value)} />
      <button
      >envoie</button>
    </div>
  );
}
export default Recherch;
