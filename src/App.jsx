import { useDispatch } from "react-redux";
import { useState } from "react";
import { increment, decrement, reset } from "./features/counterSlice";
import { addchaine, resetchain } from "./features/chaineslice";
import { adduser,deleteuser } from "./features/userslice";
import { useSelector } from "react-redux";

export const App = () => {
  const [name, setname] = useState("");
  const [age, setage] = useState(0);
  const dispatch = useDispatch();
  const chaine = useSelector((state) => state.chaine.chaine);
  const users = useSelector((state) => state.users.users);
  const count = useSelector((state) => state.counter.count);
  function handlsubmit(e) {
    e.preventDefault();
    let user={
        id:users.length+1,
        name:name,
        age:age
    }
    dispatch(adduser(user))
  }

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

      <p>{chaine}</p>
      <button onClick={() => dispatch(addchaine())}>add chaine</button>
      <button onClick={() => dispatch(resetchain())}>reset chaine</button>

      <form onSubmit={handlsubmit}>
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setname(e.target.value)}
        />
        <input
          type="number"
          name="age"
          value={age}
          onChange={(e) => setage(e.target.value)}
        />
        <button type="submit" >enregistre</button>
      </form>
      {users.map((user)=>(
        <div key={user.id}>
            <p>{user.name}</p>
            <p>{user.age}</p>
            <button onClick={()=>dispatch(deleteuser(user.id))} >supprimer</button>
        </div>
      ))
    }

    </div>
  );
};
