import { useEffect, useState } from "react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api
      .get("/appointments")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error(err));
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "patient_name", label: "Paciente" },
    { key: "wa_id", label: "WhatsApp" },
    { key: "doctor_name", label: "Doctor" },
    { key: "appt_date", label: "Fecha" },
    { key: "appt_time", label: "Hora" },
    { key: "status", label: "Estado" },
    { key: "reason", label: "Motivo" },
  ];

  return (
    <div>
      <PageHeader
        title="Citas"
        subtitle="Visualiza las citas registradas en el sistema"
      />
      <DataTable columns={columns} data={appointments} />
    </div>
  );
}