import { DataTable } from "primereact/datatable";
import { get } from "../../Shared/Components/api";
import { Column } from "primereact/column";
import { useEffect, useState } from "react";


export default function AppointmentList() {
  const [list, setList] = useState<Master.BookAppointment[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await get<Master.BookAppointment[]>("ClinicAppointment/GetClinicAppointment");
        if (response) setList(response);
      } catch (error) {
        console.error("Error fetching clinic data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="card">
        <DataTable value={list} tableStyle={{ minWidth: '50rem' }}>
          <Column header="Sr. No." body={(_, options) => options.rowIndex + 1} />
          <Column field="patientName" header="Patient Name" />
          <Column field="clinicName" header="Clinic Name" />
          <Column field="appointmentDate" header="Appointment Date" />
          <Column field="availableSlot" header="Booked Slot" />
        </DataTable>
       
      </div>
       
    </>
  );
}