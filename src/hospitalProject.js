import { connectDB, disconnectDB } from "./db.js";
import { Patient } from "./models/Patient.js";
import { MedicalRecord } from "./models/MedicalRecord.js";
import { Appointment } from "./models/Appointment.js";

const seedDatabase = async () => {
  // Limpiar colecciones para evitar duplicados en cada prueba
  await Patient.deleteMany({});
  await MedicalRecord.deleteMany({});
  await Appointment.deleteMany({});

  const patients = await Patient.insertMany([
    {
      firstName: "John",
      lastName: "Doe",
      idNumber: 1234567,
      birthDate: new Date("1985-05-20"),
      gender: "Male",
      address: "123 Main St",
      numberPhone: "1234567890",
    },
    {
      firstName: "Jane",
      lastName: "Smith",
      idNumber: 2345678,
      birthDate: new Date("1992-09-15"),
      gender: "Female",
      address: "456 Elm St",
      numberPhone: "9876543210",
    },
    {
      firstName: "Carlos",
      lastName: "Mendoza",
      idNumber: 3456789,
      birthDate: new Date("1978-02-10"),
      gender: "Male",
      address: "789 Maple Ave",
      numberPhone: "5551234567",
    },
    {
      firstName: "Alice",
      lastName: "Brown",
      idNumber: 4567890,
      birthDate: new Date("2005-11-30"),
      gender: "Female",
      address: "101 Pine Rd",
      numberPhone: "4445556666",
    },
    {
      firstName: "David",
      lastName: "Wilson",
      idNumber: 5678901,
      birthDate: new Date("1960-07-04"),
      gender: "Male",
      address: "202 Cedar St", // Cambiado "Cédar" por "Cedar" para evitar la tilde
      numberPhone: "7778889999",
    },
  ]);

  const [p1, p2, p3, p4, p5] = patients;

  await MedicalRecord.insertMany([
    {
      patient: p1._id,
      diagnosis: "Hipertensión",
      treatment: "Losartán 50mg diario",
      notes: "Controlar sodio",
    },
    {
      patient: p1._id,
      diagnosis: "Resfriado común",
      treatment: "Paracetamol 500mg",
      notes: "Reposo 3 días",
    },
    {
      patient: p2._id,
      diagnosis: "Migraña crónica",
      treatment: "Ibuprofeno 400mg si hay dolor",
      notes: "Evitar luces fuertes",
    },
    {
      patient: p2._id,
      diagnosis: "Anemia leve",
      treatment: "Suplemento de Hierro",
      notes: "Control en 3 meses",
    },
    {
      patient: p3._id,
      diagnosis: "Esguince de tobillo",
      treatment: "Vendaje e inmovilización",
      notes: "Terapia física",
    },
    {
      patient: p3._id,
      diagnosis: "Gastritis",
      treatment: "Omeprazol 20mg",
      notes: "Dieta blanda",
    },
    {
      patient: p4._id,
      diagnosis: "Alergia estacional",
      treatment: "Cetirizina 10mg",
      notes: "Uso diario en primavera",
    },
    {
      patient: p4._id,
      diagnosis: "Infección de oído",
      treatment: "Amoxicilina suspension",
      notes: "Cumplir tratamiento de 7 días",
    },
    {
      patient: p5._id,
      diagnosis: "Diabetes Tipo 2",
      treatment: "Metformina 850mg",
      notes: "Chequeo glucémico diario",
    },
    {
      patient: p5._id,
      diagnosis: "Control Oftalmológico",
      treatment: "Uso de lentes de descanso",
      notes: "Cambio de cristales",
    },
  ]);

  await Appointment.insertMany([
    {
      patientId: p1._id,
      appointmentDateTime: new Date("2026-06-15T09:00:00"),
      reason: "Revisión Presión Arterial",
    },
    {
      patientId: p1._id,
      appointmentDateTime: new Date("2026-06-20T10:30:00"),
      reason: "Seguimiento general",
    },
    {
      patientId: p2._id,
      appointmentDateTime: new Date("2026-06-15T11:00:00"),
      reason: "Chequeo de niveles de hierro",
    },
    {
      patientId: p2._id,
      appointmentDateTime: new Date("2026-06-22T08:00:00"),
      reason: "Consulta por migraña",
    },
    {
      patientId: p3._id,
      appointmentDateTime: new Date("2026-06-16T14:00:00"),
      reason: "Evaluación del esguince",
    },
    {
      patientId: p3._id,
      appointmentDateTime: new Date("2026-06-25T15:30:00"),
      reason: "Gastroenterología",
    },
    {
      patientId: p4._id,
      appointmentDateTime: new Date("2026-06-17T16:00:00"),
      reason: "Control de Alergia",
    },
    {
      patientId: p4._id,
      appointmentDateTime: new Date("2026-06-17T16:30:00"),
      reason: "Revisión otorrino",
    },
    {
      patientId: p5._id,
      appointmentDateTime: new Date("2026-06-18T10:00:00"),
      reason: "Rutina Endocrinología",
    },
    {
      patientId: p5._id,
      appointmentDateTime: new Date("2026-06-29T11:00:00"),
      reason: "Resultados de laboratorio",
    },
  ]);

  console.log("👉 Base de datos poblada exitosamente con la data de prueba.");
  return patients;
};

// 1. Obtener todos los pacientes (PAGINADO)
const getPatientsPaginated = async (page = 1, limit = 2) => {
  const skip = (page - 1) * limit;
  const total = await Patient.countDocuments();
  const results = await Patient.find().skip(skip).limit(limit);

  console.log(
    `\n--- 👥 Pacientes (Página ${page} de ${Math.ceil(total / limit)}) ---`,
  );
  results.forEach((p) =>
    console.log(
      `- ${p.firstName} ${p.lastName}, Edad: ${p.age} años, Teléfono: ${p.numberPhone}`,
    ),
  );
};

// 2. Obtener Historial Médico de un paciente específico
const getPatientHistory = async (patientId) => {
  const patient = await Patient.findById(patientId);
  if (!patient) return console.log("Paciente no encontrado");

  // Buscamos usando el campo 'patient' de tu esquema
  const records = await MedicalRecord.find({ patient: patientId });
  const appointments = await Appointment.find({ patientId });

  console.log(
    `\n--- 🏥 Historial de: ${patient.firstName} ${patient.lastName} ---`,
  );
  console.log("\n ➡️  Registros Clínicos activos encontrados:", records.length);
  records.forEach((r) =>
    console.log(
      `  * Diagnóstico: ${r.diagnosis} | Tratamiento: ${r.treatment}`,
    ),
  );

  console.log("\n ➡️  Citas registradas:", appointments.length);
  appointments.forEach((a) =>
    console.log(
      `  * Fecha: ${a.appointmentDateTime.toLocaleString()} | Motivo: ${a.reason}`,
    ),
  );
};

// 3. Obtener citas médicas para una fecha específica
const getAppointmentsByDate = async (dateString) => {
  const startOfDay = new Date(dateString);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(dateString);
  endOfDay.setHours(23, 59, 59, 999);

  const appointments = await Appointment.find({
    appointmentDateTime: { $gte: startOfDay, $lte: endOfDay },
  }).populate("patientId", "firstName lastName");

  console.log(`\n--- 📅 Citas programadas para el ${dateString} ---`);
  if (appointments.length === 0) console.log("No hay citas este día.");
  appointments.forEach((a) =>
    console.log(
      `  * [${a.appointmentDateTime.toLocaleTimeString()}] Paciente: ${a.patientId.firstName} ${a.patientId.lastName} | Motivo: ${a.reason}`,
    ),
  );
};

// 4. Actualizar información de un paciente
const updatePatientInfo = async (patientId, updateData) => {
  const updatedPatient = await Patient.findByIdAndUpdate(
    patientId,
    updateData,
    { returnDocument: "after" },
  );
  console.log(
    `\n✅ Paciente modificado correctamente: ${updatedPatient.firstName} ${updatedPatient.lastName} -> Nueva Dirección: ${updatedPatient.address}`,
  );
};

// 5. Eliminar un registro médico específico (SOFT-DELETE)
const softDeleteMedicalRecord = async (recordId) => {
  const deletedRecord = await MedicalRecord.findByIdAndUpdate(
    recordId,
    { isDeleted: true, deletedAt: new Date() },
    { returnDocument: "after" },
  );
  console.log(
    `\n🗑️ Soft-Delete aplicado al registro ID: ${recordId} (${deletedRecord.diagnosis})`,
  );
};

// FUNCIÓN PRINCIPAL DE EJECUCIÓN

const main = async () => {
  try {
    await connectDB();

    // 1. Poblamos la BD y recuperamos los pacientes insertados
    const currentPatients = await seedDatabase();
    const targetPatient = currentPatients[0]; // Seleccionamos a John Doe para las pruebas

    // 2. Operación 1: Paginación Automatizada y Dinámica 🚀
    console.log("\n--- 🚀 Iniciando Paginación Automatizada ---");
    const limit = 2; // Cantidad de elementos por página

    // Contamos dinámicamente cuántos pacientes hay en MongoDB realmente
    const totalPatients = await Patient.countDocuments();
    const totalPages = Math.ceil(totalPatients / limit);

    // Recorre automáticamente todas las páginas necesarias (en este caso, 3 páginas)
    for (let page = 1; page <= totalPages; page++) {
      await getPatientsPaginated(page, limit);
    }

    // 3. Operación 2: Ver historial completo de John Doe
    await getPatientHistory(targetPatient._id);

    // 4. Operación 3: Buscar las citas del 17 de Junio de 2026
    await getAppointmentsByDate("2026-06-17");

    // 5. Operación 4: Modificar dirección de un paciente
    await updatePatientInfo(targetPatient._id, {
      address: "999 New Avenue Corporate",
    });

    // 6. Operación 5: Buscar un registro clínico de John Doe y aplicarle Soft-Delete
    const recordToDoc = await MedicalRecord.findOne({
      patient: targetPatient._id,
    });
    if (recordToDoc) {
      await softDeleteMedicalRecord(recordToDoc._id);
    }

    // 7. Verificación final del Soft-Delete
    console.log("\n--- 🔍 Verificación del Soft-Delete ---");
    const finalHistory = await MedicalRecord.find({
      patient: targetPatient._id,
    });
    console.log(
      `Registros clínicos activos en la consulta de John Doe: ${finalHistory.length} (Debería haber quedado solo 1)`,
    );
  } catch (error) {
    console.error("Error crítico durante el flujo del hospital:", error);
  } finally {
    await disconnectDB();
    console.log("\nEjecución concluida de forma segura.");
  }
};

main();
