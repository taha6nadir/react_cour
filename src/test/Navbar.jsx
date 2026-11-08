import { NavLink } from "react-router-dom"
export function Navbar(){
    return(
        <nav>
                <NavLink to="/" >Accueil</NavLink> <br />
                <NavLink to="/Students">Étudiants</NavLink> <br />
                <NavLink to="/Contact">Contact</NavLink>
        </nav>
    )
}