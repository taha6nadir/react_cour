import { createContext, useContext }  from "react";
import { useState } from "react";
import Enfant1 from "./Enfant1";
export const Context=createContext()
export default function TestUseContext() {
  const [value, setValue] = useState(0);


  return (
    <div>
      <h1>Test UseContext</h1>
      <Enfant1 valeur={value} />
    </div>
  );
}
