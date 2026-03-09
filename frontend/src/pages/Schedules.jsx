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
    day_of_week: "",
    start_time: "",
    end_time: "",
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
      day_of_week: "",
      start_time: "",
      end_time: "",
    });
    setShowModal(true);
  };

  const openEdit = (schedule) => {
    setEditingSchedule(schedule);
    setForm({
      doctor_id: schedule.doctor_id || "",
      day_of_week: schedule.day_of_week || "",
      start_time: schedule.start_time || "",
      end_time: schedule.end_time || "",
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
    { key: "day_of_week", label: "Día" },
    { key: "start_time", label: "Hora inicio" },
    { key: "end_time", label: "Hora fin" },
  ];

  return (
    <div>
      <PageHeader
        title="Horarios"
        subtitle="Administra los horarios disponibles de los doctores"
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
                    {doctor.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Día</label>
              <select
                value={form.day_of_week}
                onChange={(e) =>
                  setForm({ ...form, day_of_week: e.target.value })
                }
                required
              >
                <option value="">Seleccione</option>
                <option value="Lunes">Lunes</option>
                <option value="Martes">Martes</option>
                <option value="Miércoles">Miércoles</option>
                <option value="Jueves">Jueves</option>
                <option value="Viernes">Viernes</option>
                <option value="Sábado">Sábado</option>
                <option value="Domingo">Domingo</option>
              </select>
            </div>

            <div className="form-group">
              <label>Hora inicio</label>
              <input
                type="time"
                value={form.start_time}
                onChange={(e) =>
                  setForm({ ...form, start_time: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Hora fin</label>
              <input
                type="time"
                value={form.end_time}
                onChange={(e) =>
                  setForm({ ...form, end_time: e.target.value })
                }
                required
              />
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