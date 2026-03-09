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
    { key: "name", label: "Nombre" },
    { key: "phone", label: "Teléfono" },
    { key: "email", label: "Correo" },
  ];

  return (
    <div>
      <PageHeader
        title="Pacientes"
        subtitle="Listado general de pacientes registrados"
      />
      <DataTable columns={columns} data={patients} />
    </div>
  );
}