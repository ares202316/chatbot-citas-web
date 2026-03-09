import {useEffect,useState} from "react"
import api from "../services/api"
import StatCard from "../components/StatCard"

export default function Dashboard(){

const [stats,setStats] = useState({
doctors:0,
patients:0,
appointments:0,
schedules:0
})

const loadStats = async ()=>{

try{

const res = await api.get("/dashboard")

setStats(res.data)

}catch(error){
console.error(error)
}

}

useEffect(()=>{
loadStats()
},[])

return(

<div>

<div className="dashboard-grid">

<StatCard
title="Doctores"
value={stats.doctors}
subtitle="Especialistas registrados"
/>

<StatCard
title="Pacientes"
value={stats.patients}
subtitle="Pacientes activos"
/>

<StatCard
title="Citas"
value={stats.appointments}
subtitle="Citas registradas"
/>

<StatCard
title="Horarios"
value={stats.schedules}
subtitle="Bloques disponibles"
/>

</div>

<div className="welcome-panel">

<h2>Bienvenido al sistema</h2>

<p>
Desde este panel podrás administrar la información principal del chatbot de citas médicas.
</p>

</div>

</div>

)

}