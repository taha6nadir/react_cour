import Result from "./result";
import Rech_Input from "./rech_input";
import Rech_Selecte from "./rech_select";
function Recherch() {
  const list = [
    { nom: "banane", type: "fruit" },
    { nom: "orange", type: "fruit" },
    { nom: "pomme", type: "fruit" },
    { nom: "raisins", type: "fruit" },
    { nom: "kiwi", type: "fruit" },
    { nom: "tomate", type: "legume" },
    { nom: "carotte", type: "legume" },
    { nom: "pomme de terre", type: "legume" },
    { nom: "navet", type: "legume" },
    { nom: "poivron", type: "legume" },
  ];
  
  function hundlerselect(){

  }
  return (
    <div>
      <Rech_Selecte tap_type={tap_type} hundlerselect={hundlerselect}/>
      <Result list={list} />
    </div>
  );
}
export default Recherch;
