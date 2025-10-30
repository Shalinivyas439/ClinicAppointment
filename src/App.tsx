

import { PrimeReactProvider} from 'primereact/api';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import 'primereact/resources/primereact.min.css'; // Core styles
import {Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './Components/Navbar';
import Dashboard from './Components/Dashboard';
import ClinicRegistration from './ClinicRegistrationPage';
import PatientRegistration from './Pages/PatientRegistrationPage';
import ClinicTimingForm from './Pages/ClinicTimingForm';
import AppointmentPage from './Pages/BookAppointment/BookAppointment';
import CustomCalendar from './Pages/AppointmentCalendar';

function App() {
 

  return (
    <>
    <PrimeReactProvider>
      
      <Navbar/>
      
      <h1>Trial For Create Project With Prime React</h1>
    </PrimeReactProvider>  
     <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard/>} />
             <Route path="/add-clinic" element={<ClinicRegistration />}/> 
         <Route path="pages/Patientdata" element={<PatientRegistration />}/> 
         <Route path="pages/ClinicTimingForm" element={<ClinicTimingForm />}/> 
         <Route path="pages/Appointment" element={<AppointmentPage />}/> 
        <Route path="pages/Calendar" element={<CustomCalendar/>}/> 
          </Routes>
        </main>
    </>
  )
}

export default App
