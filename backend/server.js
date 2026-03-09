const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   LOGIN SIMPLE
========================= */
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await pool.query(
      "SELECT id, username FROM users WHERE username = $1 AND password = $2",
      [username, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    return res.json({
      message: "Login correcto",
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Error en /login:", error);
    return res.status(500).json({ message: "Error en login" });
  }
});

/* =========================
   DOCTORS CRUD
========================= */

// Listar doctores
app.get("/doctors", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        full_name,
        specialty,
        active
      FROM doctors
      ORDER BY id ASC
    `);

    return res.json(result.rows);
  } catch (error) {
    console.error("Error en GET /doctors:", error);
    return res.status(500).json({ message: "Error obteniendo doctores" });
  }
});

// Crear doctor
app.post("/doctors", async (req, res) => {
  try {
    const { full_name, specialty, active } = req.body;

    const result = await pool.query(
      `
      INSERT INTO doctors (full_name, specialty, active)
      VALUES ($1, $2, $3)
      RETURNING id, full_name, specialty, active
      `,
      [full_name, specialty, active ?? true]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error en POST /doctors:", error);
    return res.status(500).json({ message: "Error creando doctor" });
  }
});

// Editar doctor
app.put("/doctors/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, specialty, active } = req.body;

    const result = await pool.query(
      `
      UPDATE doctors
      SET full_name = $1,
          specialty = $2,
          active = $3
      WHERE id = $4
      RETURNING id, full_name, specialty, active
      `,
      [full_name, specialty, active, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Doctor no encontrado" });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Error en PUT /doctors/:id:", error);
    return res.status(500).json({ message: "Error actualizando doctor" });
  }
});

// Eliminar doctor
app.delete("/doctors/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM doctors WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Doctor no encontrado" });
    }

    return res.json({ message: "Doctor eliminado correctamente" });
  } catch (error) {
    console.error("Error en DELETE /doctors/:id:", error);
    return res.status(500).json({ message: "Error eliminando doctor" });
  }
});

/* =========================
   PATIENTS LIST
========================= */
app.get("/patients", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        wa_id,
        full_name,
        identity_number,
        created_at
      FROM patients
      ORDER BY id ASC
    `);

    return res.json(result.rows);
  } catch (error) {
    console.error("Error en GET /patients:", error);
    return res.status(500).json({ message: "Error obteniendo pacientes" });
  }
});

/* =========================
   APPOINTMENTS LIST
========================= */
app.get("/appointments", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        a.id,
        p.full_name AS patient_name,
        p.wa_id,
        d.full_name AS doctor_name,
        a.appt_date,
        a.appt_time,
        a.status,
        a.reason,
        a.created_at
      FROM appointments a
      LEFT JOIN patients p ON p.id = a.patient_id
      LEFT JOIN doctors d ON d.id = a.doctor_id
      ORDER BY a.id ASC
    `);

    return res.json(result.rows);
  } catch (error) {
    console.error("Error en GET /appointments:", error);
    return res.status(500).json({ message: "Error obteniendo citas" });
  }
});

/* =========================
   SCHEDULES CRUD
========================= */

// Listar horarios
app.get("/schedules", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        ds.id,
        ds.doctor_id,
        d.full_name AS doctor_name,
        ds.slot_date,
        ds.slot_time,
        ds.status
      FROM doctor_slots ds
      LEFT JOIN doctors d ON d.id = ds.doctor_id
      ORDER BY ds.id ASC
    `);

    return res.json(result.rows);
  } catch (error) {
    console.error("Error en GET /schedules:", error);
    return res.status(500).json({ message: "Error obteniendo horarios" });
  }
});

// Crear horario
app.post("/schedules", async (req, res) => {
  try {
    const { doctor_id, slot_date, slot_time, status } = req.body;

    const result = await pool.query(
      `
      INSERT INTO doctor_slots (doctor_id, slot_date, slot_time, status)
      VALUES ($1, $2, $3, $4)
      RETURNING id, doctor_id, slot_date, slot_time, status
      `,
      [doctor_id, slot_date, slot_time, status || "FREE"]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error en POST /schedules:", error);
    return res.status(500).json({ message: "Error creando horario" });
  }
});

// Editar horario
app.put("/schedules/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { doctor_id, slot_date, slot_time, status } = req.body;

    const result = await pool.query(
      `
      UPDATE doctor_slots
      SET doctor_id = $1,
          slot_date = $2,
          slot_time = $3,
          status = $4
      WHERE id = $5
      RETURNING id, doctor_id, slot_date, slot_time, status
      `,
      [doctor_id, slot_date, slot_time, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Horario no encontrado" });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Error en PUT /schedules/:id:", error);
    return res.status(500).json({ message: "Error actualizando horario" });
  }
});

// Eliminar horario
app.delete("/schedules/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM doctor_slots WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Horario no encontrado" });
    }

    return res.json({ message: "Horario eliminado correctamente" });
  } catch (error) {
    console.error("Error en DELETE /schedules/:id:", error);
    return res.status(500).json({ message: "Error eliminando horario" });
  }
});

app.get("/dashboard", async (req, res) => {
  try {

    const doctors = await pool.query("SELECT COUNT(*) FROM doctors");
    const patients = await pool.query("SELECT COUNT(*) FROM patients");
    const appointments = await pool.query("SELECT COUNT(*) FROM appointments");
    const schedules = await pool.query("SELECT COUNT(*) FROM doctor_slots");

    res.json({
      doctors: doctors.rows[0].count,
      patients: patients.rows[0].count,
      appointments: appointments.rows[0].count,
      schedules: schedules.rows[0].count
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({message:"Error dashboard"});
  }
});

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando correctamente" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});