/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";

type Appointment = {
  id: number;
  patient_name: string;
  age: number;
  appointment_date: string;
  doctor: string;
};

type Doctor = {
  id: number;
  name: string;
  speciality: string;
  department: string;
};

export default function Dashboard({
  token,
  onLogout,
}: {
  token: string;
  onLogout: () => void;
}) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [form, setForm] = useState({
    patient_name: "",
    age: "",
    appointment_date: "",
    doctor: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/doctors/")
      .then((res) => res.json())
      .then((data) => setDoctors(data));

    fetch("http://127.0.0.1:8000/api/appointments/", {
      headers: { Authorization: `Token ${token}` },
    })
      .then((res) => res.json())
      .then(setAppointments);
  }, [token]);

  const book = async () => {
    setError("");
    try {
      const payload = {
        ...form,
        doctor: Number(form.doctor),
        age: Number(form.age),
      };

      const res = await fetch("http://127.0.0.1:8000/api/appointments/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setAppointments([...appointments, data]);
        setForm({
          patient_name: "",
          age: "",
          appointment_date: "",
          doctor: "",
        });
      } else {
        setError(JSON.stringify(data));
      }
    } catch {
      setError("Failed to book appointment.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl sm:text-2xl font-semibold">
          Clinic Appointment Portal
        </h1>
        <button
          onClick={onLogout}
          className="bg-white text-blue-600 hover:bg-blue-100 px-4 py-2 rounded text-sm font-medium transition"
        >
          Logout
        </button>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-12">

        <section>
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Doctors</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {doctors.map((doc) => (
              <li
                key={doc.id}
                className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition-all"
              >
                <p className="text-lg font-bold text-gray-800">{doc.name}</p>
                <p className="text-sm text-gray-600">{doc.speciality}</p>
                <p className="text-sm text-gray-500 italic">
                  {doc.department}
                </p>
                <button
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                  onClick={() =>
                    setForm({ ...form, doctor: doc.id.toString() })
                  }
                >
                  Book Appointment
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-white p-6 rounded-xl shadow space-y-4">
          <h3 className="text-xl font-semibold text-gray-700">
            Book Appointment
          </h3>
          <input
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="Patient Name"
            value={form.patient_name}
            onChange={(e) =>
              setForm({ ...form, patient_name: e.target.value })
            }
          />
          <input
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="Age"
            type="number"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          <span> Select the appointment date:</span>
          <input
            className="w-full border border-gray-300 rounded px-3 py-2"
            type="date"
            value={form.appointment_date}
            onChange={(e) =>
              setForm({ ...form, appointment_date: e.target.value })
            }
          />
          <select
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={form.doctor}
            onChange={(e) => setForm({ ...form, doctor: e.target.value })}
          >
            <option value="">Select Doctor</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} - {doc.speciality}
              </option>
            ))}
          </select>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            onClick={book}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded font-semibold"
          >
            Confirm Appointment
          </button>
        </section>
        
        <section>
          <h3 className="text-xl font-bold mb-4">Your Appointments</h3>
          <ul className="space-y-3">
            {appointments.map((a, idx) => (
              <li
                key={idx}
                className="bg-white p-4 rounded shadow text-sm text-gray-700"
              >
                <strong>{a.patient_name}</strong> with Doctor{" "}
                <strong>
                  {
                    doctors.find((d) => d.id === Number(a.doctor))?.name ||
                    `Doctor ${a.doctor}`
                  }
                </strong>{" "}
                on <strong>{a.appointment_date}</strong>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
