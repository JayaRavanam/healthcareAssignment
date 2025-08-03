import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDoctors } from "../context/DoctorsContext";

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { doctors, bookAppointment } = useDoctors();
  const doctor = doctors.find((d) => d.id === Number(id));

  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");

  if (!doctor) {
    return (
      <div>
        <p>Doctor not found.</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to list
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setConfirmation("");

    if (!patientName.trim() || !email.trim() || !selectedSlot) {
      setError("Please fill all fields and select a time slot.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    const success = bookAppointment(doctor.id, patientName, email, selectedSlot);
    if (success) {
      setConfirmation(
        `Appointment booked with ${doctor.name} on ${new Date(
          selectedSlot
        ).toLocaleString()}.`
      );
      setPatientName("");
      setEmail("");
      setSelectedSlot("");
    } else {
      setError("Failed to book appointment. Slot may no longer be available.");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
        &larr; Back to Doctors
      </Link>

      <div className="flex space-x-4 items-center mb-4">
        <img
          src={doctor.profileImage}
          alt={doctor.name}
          className="w-24 h-24 rounded-full object-cover"
        />
        <div>
          <h1 className="text-2xl font-bold">{doctor.name}</h1>
          <p className="text-gray-700">{doctor.specialization}</p>
          <p className="mt-2">{doctor.description}</p>
          <p
            className={`mt-2 font-semibold ${
              doctor.availability ? "text-green-600" : "text-red-600"
            }`}
          >
            {doctor.availability ? "Available" : "Not Available"}
          </p>
        </div>
      </div>

      <hr className="my-4" />

      <h2 className="text-xl font-semibold mb-2">Book Appointment</h2>
      {doctor.availableSlots.length === 0 ? (
        <p className="text-red-600">No slots available currently.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-1" htmlFor="patientName">
              Patient Name
            </label>
            <input
              id="patientName"
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div>
            <label className="block font-medium mb-1" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div>
            <label className="block font-medium mb-1" htmlFor="datetime">
              Date & Time
            </label>
            <select
              id="datetime"
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="">Select a slot</option>
              {doctor.availableSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {new Date(slot).toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          {error && <p className="text-red-600">{error}</p>}
          {confirmation && <p className="text-green-600">{confirmation}</p>}

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            disabled={!doctor.availability}
          >
            Book Appointment
          </button>
        </form>
      )}
    </div>
  );
};

export default DoctorProfile;
