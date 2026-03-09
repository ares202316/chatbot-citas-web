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
    { key: "doctor_name", label: "Doctor" },
    { key: "appointment_date", label: "Fecha" },
    { key: "status", label: "Estado" },
  ];

  return (
    <div>
      <PageHeader
        title="Citas"
        subtitle="Visualiza las citas programadas en el sistema"
      />
      <DataTable columns={columns} data={appointments} />
    </div>
  );
}