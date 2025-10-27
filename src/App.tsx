// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

import { PrimeReactProvider} from 'primereact/api';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import 'primereact/resources/primereact.min.css'; // Core styles
import {Routes, Route } from 'react-router-dom';

 import './App.css'
import Navbar from './Components/Navbar';
import Dashboard from './Components/Dashboard';
//import "./index.css"
import ClinicRegistration from './ClinicRegistrationPage';
import PatientRegistration from './Pages/PatientRegistrationPage';
import ClinicTimingForm from './Pages/ClinicTimingForm';
import AppointmentPage from './Pages/AppointmentPage';
//import EventCalendar from './EventCalendar';

// import FormLayoutDemo from './trialpage';
//import { Menubar } from 'primereact/menubar';
function App() {
  // const [count, setCount] = useState(0)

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
          </Routes>
        </main>
    </>
  )
}

export default App
