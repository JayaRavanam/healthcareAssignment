export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  profileImage: string;
  availability: boolean;
  description: string;
  availableSlots: string[];
}
