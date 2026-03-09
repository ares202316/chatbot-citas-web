import { useEffect, useState } from "react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [form, setForm] = useState({
    full_name: "",
    specialty: "",
    active: true,
  });

  const loadDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const openCreate = () => {
    setEditingDoctor(null);
    setForm({
      full_name: "",
      specialty: "",
      active: true,
    });
    setShowModal(true);
  };

  const openEdit = (doctor) => {
    setEditingDoctor(doctor);
    setForm({
      full_name: doctor.full_name || "",
      specialty: doctor.specialty || "",
      active: doctor.active === "Sí" ? true : doctor.active,
    });
    setShowModal(true);
  };

  const saveDoctor = async (e) => {
    e.preventDefault();

    try {
      if (editingDoctor) {
        await api.put(`/doctors/${editingDoctor.id}`, form);
      } else {
        await api.post("/doctors", form);
      }

      setShowModal(false);
      loadDoctors();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("¿Deseas eliminar este doctor?")) return;

    try {
      await api.delete(`/doctors/${id}`);
      loadDoctors();
    } catch (error) {
      console.error(error);
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "full_name", label: "Nombre completo" },
    { key: "specialty", label: "Especialidad" },
    { key: "active", label: "Activo" },
  ];

  const doctorsTable = doctors.map((doctor) => ({
    ...doctor,
    active: doctor.active ? "Sí" : "No",
  }));

  return (
    <div>
      <PageHeader
        title="Doctores"
        subtitle="Administra los doctores registrados"
        buttonText="Nuevo doctor"
        onClick={openCreate}
      />

      <DataTable
        columns={columns}
        data={doctorsTable}
        actions={(row) => (
          <div className="table-actions">
            <button className="edit-btn" onClick={() => openEdit(row)}>
              Editar
            </button>
            <button className="delete-btn" onClick={() => deleteDoctor(row.id)}>
              Eliminar
            </button>
          </div>
        )}
      />

      {showModal && (
        <Modal
          title={editingDoctor ? "Editar doctor" : "Nuevo doctor"}
          onClose={() => setShowModal(false)}
        >
          <form className="modal-form" onSubmit={saveDoctor}>
            <div className="form-group">
              <label>Nombre completo</label>
              <input
                type="text"
                value={form.full_name}
                onChange={(e) =>
                  setForm({ ...form, full_name: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Especialidad</label>
              <input
                type="text"
                value={form.specialty}
                onChange={(e) =>
                  setForm({ ...form, specialty: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Activo</label>
              <select
                value={form.active ? "true" : "false"}
                onChange={(e) =>
                  setForm({ ...form, active: e.target.value === "true" })
                }
              >
                <option value="true">Sí</option>
                <option value="false">No</option>
              </select>
            </div>

            <button className="primary-btn full-btn" type="submit">
              {editingDoctor ? "Actualizar" : "Guardar"}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}