import { useEffect, useState } from "react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api
      .get("/patients")
      .then((res) => setPatients(res.data))
      .catch((err) => console.error(err));
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "wa_id", label: "WhatsApp" },
    { key: "full_name", label: "Nombre completo" },
    { key: "identity_number", label: "Identidad" },
    { key: "created_at", label: "Creado" },
  ];

  return (
    <div>
      <PageHeader
        title="Pacientes"
        subtitle="Listado de pacientes registrados por el chatbot"
      />
      <DataTable columns={columns} data={patients} />
    </div>
  );
}