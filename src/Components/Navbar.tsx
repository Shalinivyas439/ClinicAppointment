
import { Menubar } from 'primereact/menubar';
import type { MenuItem } from 'primereact/menuitem';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const items: MenuItem[] = [
        {
            label: 'Home',
            icon: 'pi pi-home',
            command: () => navigate("/") 
        },
        {
            label: 'clinic Registration',
            icon: 'pi pi-star',
            command: () => navigate("/add-clinic")
        },
        {
            label: 'Patient Registration',
            icon: 'pi pi-star',
            command: () => navigate("pages/Patientdata")
        },
        {
            label: 'Clinic Timing Master',
            icon: 'pi pi-star',
            command: () => navigate("pages/ClinicTimingForm")
        },
       {
            label: 'Clinic Appointment',
            icon: 'pi pi-star',
            command: () => navigate("pages/Appointment")
        },
        {
            label: 'Clinic Appointment Calender',
            icon: 'pi pi-star',
            command: () => navigate("pages/Calendar")
        },
       
       
    ];
    
    return (
       <div className="navbar-wrapper">
  <Menubar model={items} />
</div>

    )
}
        