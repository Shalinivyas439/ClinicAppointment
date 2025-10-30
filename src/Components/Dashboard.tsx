import { Card } from "primereact/card";
//import { Button } from "primereact/button";
import 'primeflex/primeflex.scss';
import { useEffect, useState } from "react";
import { get } from "../Shared/Components/api";
//import CustomCalendar from "../Pages/AppointmentCalendar";
export default function Dashboard() {
  const [clinicCount, setClinicCount] = useState<number | null>(null);
 const [patientCount, setPatientCount] = useState<number | null>(null);
  useEffect(() => {
    const fetchClinicCount = async () => {
   
        const response = await get<number>("ClinicRegistration/GetClinicCount");
        setClinicCount(response);
    };

    fetchClinicCount();
  }, []);
 useEffect(() => {
    const fetchPatientCount = async () => {
   
        const response = await get<number>("PatientRegistration/GetPatientCount");
        setPatientCount(response);
    };

    fetchPatientCount();
  }, []);
  return (
    <>
    <div className="dashboard">
      <div className="dashboard-grid">

    <Card title="Number Of Registered Clinics">
      <h2>
        {clinicCount !== null ? clinicCount : "Loading..."}
      </h2>

      {/* <Button
        label="View Details"
        icon="pi pi-search"
        className="mt-2"
        onClick={() => {
          // Example: Navigate or show modal
          console.log("View clinic details clicked");
        }}
      /> */}
    </Card>
     <Card title="Number Of Registered Patients">
          <h2>
        {patientCount !== null ? patientCount : "Loading..."}
      </h2>

          {/* <Button label="View Details" icon="pi pi-search" className="mt-2" /> */}
        </Card>


    
<Card title="Performance" subTitle="Current Week">
          <p>Growth: 12%</p>
          {/* <Button label="View Report" icon="pi pi-chart-line" className="mt-5" /> */}
        </Card>
        </div>
        {/* <CustomCalendar></CustomCalendar> */}
        </div>

    </>
    
    
  );
}
