declare namespace Master {
interface BookAppointment {
    id: number;
    patientName: string;
    clinicID: number;
    appointmentDate: string;
    timeSlot: string;
  }
  interface ClinicTiming {
    id: number;
    clinicName: string;
    dayName: string;
    openingTime: string;
    closingTime: string;
       
  }
}