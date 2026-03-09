import {useNavigate} from "react-router-dom"

export default function Topbar(){

const navigate = useNavigate()

const user = JSON.parse(localStorage.getItem("user"))

const logout = ()=>{

localStorage.removeItem("user")

navigate("/")

}

return(

<header className="topbar">

<div>

<h3>Panel Administrativo</h3>

<p>Gestión de chatbot de citas médicas</p>

</div>

<div className="topbar-user">

<div className="avatar">

{user?.username?.charAt(0).toUpperCase()}

</div>

<div>

<strong>{user?.username}</strong>

<p>Administrador</p>

</div>

<button
onClick={logout}
style={{
marginLeft:"15px",
padding:"8px 12px",
border:"none",
background:"#ef4444",
color:"white",
borderRadius:"8px",
cursor:"pointer"
}}
>

Cerrar sesión

</button>

</div>

</header>

)

}