import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Alice Smith",
    specialization: "Cardiologist",
    profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
    availability: true,
    description: "Experienced Cardiologist dedicated to heart health.",
    availableSlots: [
      "2025-08-05T09:00",
      "2025-08-05T11:00",
      "2025-08-06T14:00",
    ],
  },
  {
    id: 2,
    name: "Dr. Bob Johnson",
    specialization: "Dentist",
    profileImage: "https://randomuser.me/api/portraits/men/46.jpg",
    availability: false,
    description: "Dental specialist focused on patient comfort.",
    availableSlots: ["2025-08-07T10:00", "2025-08-08T13:00"],
  },
  // Add more doctors as needed
];
