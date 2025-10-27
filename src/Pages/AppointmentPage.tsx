  import { useState, useEffect } from 'react';
  import { InputText } from 'primereact/inputtext';
  import { Button } from 'primereact/button';
  import { post, get } from '../Shared/api';
  import { DataTable } from 'primereact/datatable';
  import { Column } from 'primereact/column';
  import 'primeflex/primeflex.scss';
  import ClinicDropdown from '../Components/ClinicDropdown';
  import { Dropdown } from 'primereact/dropdown';

  interface ClinicItem {
    id: number;
    patientName: string;
    clinicID: number;
    appointmentDate: string;
    timeSlot: string;
  }

  export default function Appointment() {
    const [patientName, setPatientName] = useState<string | null>(null);
    const [clinicID, setClinicID] = useState<number | null>(null);
    const [appointmentDate, setAppointmentDate] = useState('');
    const [timeSlotOptions, setTimeSlotOptions] = useState<string[]>([]);
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
    const [list, setList] = useState<ClinicItem[]>([]);

    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await get<ClinicItem[]>("ClinicAppointment/GetClinicAppointment");
          if (Array.isArray(response)) {
            setList(response);
          } else {
            console.warn("Unexpected response format:", response);
          }
        } catch (error) {
          console.error("Error fetching clinic data:", error);
        }
      };
      fetchData();
    }, []);

    useEffect(() => {
      const fetchTimeSlots = async () => {
        if (clinicID && appointmentDate) {
          try {
            const data = await get<string[]>(
              `ClinicAppointment/GetClinicTimeSlots?clinicId=${clinicID}&date=${appointmentDate}`
            );
            setTimeSlotOptions(Array.isArray(data) ? data : []);
          } catch (err) {
            console.error('Error fetching time slots:', err);
            setTimeSlotOptions([]);
          }
        }
      };
      fetchTimeSlots();
    }, [clinicID, appointmentDate]);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const data = {
    ClinicID: clinicID,
    PatientName: patientName,
    AppointmentDate: appointmentDate,
    AvailableSlot: selectedTimeSlot
  };

  console.log("Submitting data:", data);

  try {
    await post("ClinicAppointment/InsertClinicAppointment", data);
    alert("Clinic Appointment saved successfully.");

    const updatedList = await get<ClinicItem[]>("ClinicAppointment/GetClinicAppointment");
    setList(updatedList);
  } catch (err) {
    console.error("Error saving appointment:", err);
  }
};
    return (
      <form className="p-fluid" autoComplete="off" onSubmit={handleSubmit}>
        <div className="card">
          <div className="flex">
            <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
              <label>Patient Name</label>
              <InputText
                autoComplete="off"
                value={patientName ?? ""}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter Patient Name"
                required
              />
            </div>

            <div className="h-4rem bg-primary font-bold p-4 border-round">
              <label>Clinic Name</label>
              <ClinicDropdown value={clinicID} onChange={setClinicID} />
            </div>
      
            <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
              <label>Appointment Date</label>
              <InputText
                type="date"
                autoComplete="off"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                required
              />
            </div>

            <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
              <label>Time Slot</label>
              <Dropdown
                id="timeSlot"
                value={selectedTimeSlot}
                options={timeSlotOptions.map((slot) => ({ label: slot, value: slot }))}
                onChange={(e) => setSelectedTimeSlot(e.value)}
                placeholder="Select Time Slot"
                className="w-full"
                emptyMessage="No slots available"
              />
            </div>

            <div className="flex-1 h-4rem bg-success font-bold text-center p-4 border-round mx-4 mt-5">
              <Button type="submit">Submit</Button>
            </div>
          </div>
        </div>

        <div className="card">
          <DataTable value={list} tableStyle={{ minWidth: '50rem' }}>
            <Column header="Sr. No." body={(_, options) => options.rowIndex + 1} />
            <Column field="patientName" header="Patient Name" />
            <Column field="clinicName" header="Clinic Name" />
            <Column field="appointmentDate" header="Appointment Date" />
            <Column field="availableSlot" header="Booked Slot" />
            
          </DataTable>
        </div>
      </form>
    );
  }