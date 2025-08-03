import React, { useState } from "react";
import { useDoctors } from "../context/DoctorsContext";
import { Link } from "react-router-dom";

const LandingPage: React.FC = () => {
  const { doctors } = useDoctors();
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search doctors by name or specialization"
        className="w-full p-2 border border-gray-300 rounded mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredDoctors.length === 0 ? (
        <p className="text-center text-gray-500">No doctors found.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {filteredDoctors.map((doctor) => (
            <li
              key={doctor.id}
              className="bg-white p-4 rounded shadow flex items-center space-x-4"
            >
              <img
                src={doctor.profileImage}
                alt={doctor.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h2 className="text-lg font-semibold">{doctor.name}</h2>
                <p className="text-gray-600">{doctor.specialization}</p>
                <p
                  className={`mt-1 text-sm font-medium ${
                    doctor.availability ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {doctor.availability ? "Available" : "Not Available"}
                </p>
              </div>
              <Link
                to={`/doctor/${doctor.id}`}
                className="text-blue-600 hover:underline"
              >
                View Profile
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LandingPage;
