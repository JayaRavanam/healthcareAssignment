import React, { createContext, useContext, useState, ReactNode } from "react";
import { Doctor } from "../types";
import { doctors as initialDoctors } from "../data/doctors";

// Define the shape of context
interface DoctorsContextType {
  doctors: Doctor[];
  bookAppointment: (
    doctorId: number,
    patientName: string,
    email: string,
    datetime: string
  ) => boolean;
}

// Create context
const DoctorsContext = createContext<DoctorsContextType | undefined>(undefined);

// Props type for the provider
interface DoctorsProviderProps {
  children: ReactNode;
}

// Provider component
export const DoctorsProvider: React.FC<DoctorsProviderProps> = ({ children }) => {
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);

  const bookAppointment = (
    doctorId: number,
    patientName: string,
    email: string,
    datetime: string
  ): boolean => {
    const doctor = doctors.find((d) => d.id === doctorId);
    if (!doctor) return false;
    if (!doctor.availableSlots.includes(datetime)) return false;

    // Properly compute the new available slots and availability
    const updatedDoctors = doctors.map((d) => {
      if (d.id === doctorId) {
        const newSlots = d.availableSlots.filter((slot) => slot !== datetime);
        return {
          ...d,
          availableSlots: newSlots,
          availability: newSlots.length > 0,
        };
      }
      return d;
    });

    setDoctors(updatedDoctors);
    return true;
  };

  return (
    <DoctorsContext.Provider value={{ doctors, bookAppointment }}>
      {children}
    </DoctorsContext.Provider>
  );
};

// Hook for accessing the context
export const useDoctors = () => {
  const context = useContext(DoctorsContext);
  if (!context) {
    throw new Error("useDoctors must be used within a DoctorsProvider");
  }
  return context;
};
