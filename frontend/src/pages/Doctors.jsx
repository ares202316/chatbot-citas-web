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
    name: "",
    specialty: "",
    phone: "",
    email: "",
  });

  const loadDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error("Error cargando doctores", error);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const openCreate = () => {
    setEditingDoctor(null);
    setForm({ name: "", specialty: "", phone: "", email: "" });
    setShowModal(true);
  };

  const openEdit = (doctor) => {
    setEditingDoctor(doctor);
    setForm({
      name: doctor.name || "",
      specialty: doctor.specialty || "",
      phone: doctor.phone || "",
      email: doctor.email || "",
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
      console.error("Error guardando doctor", error);
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("¿Deseas eliminar este doctor?")) return;

    try {
      await api.delete(`/doctors/${id}`);
      loadDoctors();
    } catch (error) {
      console.error("Error eliminando doctor", error);
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Nombre" },
    { key: "specialty", label: "Especialidad" },
    { key: "phone", label: "Teléfono" },
    { key: "email", label: "Correo" },
  ];

  return (
    <div>
      <PageHeader
        title="Doctores"
        subtitle="Administra los doctores registrados en el sistema"
        buttonText="Nuevo doctor"
        onClick={openCreate}
      />

      <DataTable
        columns={columns}
        data={doctors}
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
              <label>Nombre</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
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
              <label>Teléfono</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Correo</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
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