import { useState} from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Dialog } from "primereact/dialog";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
//import { get } from "../../Shared/Components/api";

// type-only import (TypeScript safe)
import type { DateClickArg } from "@fullcalendar/core";
import { get } from "../Shared/Components/api";

export default function AppointmentCalendar() {
  const [visible, setVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<any[]>([]);

  // 🔹 Fetch appointments for selected date

  
  const fetchAppointments = async (date: string) => {
    try {
      const data = await get<Master.BookAppointment[]>(`ClinicAppointment/GetAppointmentByDate?date=${date}`);
      setAppointments(data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setAppointments([]);
    }
  };

  // 🔹 When user clicks a date in calendar
  const handleDateClick = async (info: DateClickArg) => {
    const clickedDate = info.dateStr; // yyyy-mm-dd format
    setSelectedDate(clickedDate);
    await fetchAppointments(clickedDate);
    setVisible(true);
  };

  return (
      
    <div className="p-fluid card">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        dateClick={handleDateClick}
        height="700px"
      />

      {/* 🔹 Popup Modal */}
      <Dialog
        header={`Appointments on ${selectedDate}`}
        visible={visible}
        style={{ width: "50vw" }}
        onHide={() => setVisible(false)}
      >
        {appointments.length > 0 ? (
          <DataTable value={appointments} tableStyle={{ minWidth: "50rem" }}>
            <Column field="patientName" header="Patient Name" />
            <Column field="clinicName" header="Clinic Name" />
            <Column field="availableSlot" header="Time Slot" />
            {/* <Column field="appointmentDate" header="Date" /> */}
          </DataTable>
        ) : (
          <p>No appointments found for this date.</p>
        )}
      </Dialog>
    </div>
  );
}
