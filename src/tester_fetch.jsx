import { useState } from "react"
function Teste_fetch(){
    const [users,setusers]=useState([])
    function getUsers(){
        const getdata=async()=>{
            const response= await fetch('https://jsonplaceholder.typicode.com/users')
            const users=await response.json()
            return users
        }
        getdata().then((users)=>setusers(users))
    }
    return(
        <div>
            <button onClick={getUsers}>afficher</button>
            {
                users.map(user=>(
                    <div key={user.id}>
                        {user.name}
                    </div>
                ))
            }
        </div>
    )
}
export default Teste_fetch