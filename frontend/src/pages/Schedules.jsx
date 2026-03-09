import { useEffect, useState } from "react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";

export default function Schedules() {
  const [schedules, setSchedules] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [form, setForm] = useState({
    doctor_id: "",
    slot_date: "",
    slot_time: "",
    status: "FREE",
  });

  const loadSchedules = async () => {
    try {
      const res = await api.get("/schedules");
      setSchedules(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadSchedules();
    loadDoctors();
  }, []);

  const openCreate = () => {
    setEditingSchedule(null);
    setForm({
      doctor_id: "",
      slot_date: "",
      slot_time: "",
      status: "FREE",
    });
    setShowModal(true);
  };

  const openEdit = (schedule) => {
    setEditingSchedule(schedule);
    setForm({
      doctor_id: schedule.doctor_id || "",
      slot_date: schedule.slot_date || "",
      slot_time: schedule.slot_time || "",
      status: schedule.status || "FREE",
    });
    setShowModal(true);
  };

  const saveSchedule = async (e) => {
    e.preventDefault();

    try {
      if (editingSchedule) {
        await api.put(`/schedules/${editingSchedule.id}`, form);
      } else {
        await api.post("/schedules", form);
      }

      setShowModal(false);
      loadSchedules();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteSchedule = async (id) => {
    if (!window.confirm("¿Deseas eliminar este horario?")) return;

    try {
      await api.delete(`/schedules/${id}`);
      loadSchedules();
    } catch (error) {
      console.error(error);
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "doctor_name", label: "Doctor" },
    { key: "slot_date", label: "Fecha" },
    { key: "slot_time", label: "Hora" },
    { key: "status", label: "Estado" },
  ];

  return (
    <div>
      <PageHeader
        title="Horarios"
        subtitle="Administra los horarios de los doctores"
        buttonText="Nuevo horario"
        onClick={openCreate}
      />

      <DataTable
        columns={columns}
        data={schedules}
        actions={(row) => (
          <div className="table-actions">
            <button className="edit-btn" onClick={() => openEdit(row)}>
              Editar
            </button>
            <button className="delete-btn" onClick={() => deleteSchedule(row.id)}>
              Eliminar
            </button>
          </div>
        )}
      />

      {showModal && (
        <Modal
          title={editingSchedule ? "Editar horario" : "Nuevo horario"}
          onClose={() => setShowModal(false)}
        >
          <form className="modal-form" onSubmit={saveSchedule}>
            <div className="form-group">
              <label>Doctor</label>
              <select
                value={form.doctor_id}
                onChange={(e) =>
                  setForm({ ...form, doctor_id: e.target.value })
                }
                required
              >
                <option value="">Seleccione</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.full_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Fecha</label>
              <input
                type="date"
                value={form.slot_date}
                onChange={(e) =>
                  setForm({ ...form, slot_date: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Hora</label>
              <input
                type="time"
                value={form.slot_time}
                onChange={(e) =>
                  setForm({ ...form, slot_time: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Estado</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option value="FREE">FREE</option>
                <option value="BOOKED">BOOKED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>

            <button className="primary-btn full-btn" type="submit">
              {editingSchedule ? "Actualizar" : "Guardar"}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}