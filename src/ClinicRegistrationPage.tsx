import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
// import { Card } from 'primereact/card';
// import { Divider } from 'primereact/divider';
import { post,get } from './Shared/Components/api';
import  {  useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import 'primeflex/primeflex.scss';
 interface ClinicItem {
    id: number;
    clinicName: string;
    parmanentAddress: string;
     clinicContactNumber: string;
      clinicEmail: string;
       userName: string;
        password: string;
  }


   export default function ClinicRegistration() {
     const [clinicName, setName] = useState("");
      const [clinicAddress, setAddress] = useState("");
      const [clinicContactNumber, setContact] = useState("");
      const [clinicEmail, setEmail] = useState("");
      const [list, setList] = useState<ClinicItem[]>([]);
  //const navigate = useNavigate();
useEffect(() => {
  const fetchData = async () => {
    try {
      // ✅ Tell TypeScript what type the API will return
      const response = await get<ClinicItem[]>("ClinicRegistration/GetAllClinicData");
      console.log("API Response:", response);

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

    return (

         <form className="p-fluid" autoComplete="off"
        onSubmit={async (e) => {
  e.preventDefault();
  const data = {
     clinicName, 
    parmanentAddress: clinicAddress,
     clinicContactNumber,
    clinicEmail,
    IsActive: true
  };

  await post("ClinicRegistration/InsertClinicData", data);
  alert("Clinic saved successfully.");

  setName('');
    setAddress('');
    setContact('');
    setEmail('');
    
  const updatedList = await get<ClinicItem[]>("ClinicRegistration/GetAllClinicData");
  setList(updatedList);
  console.log("Response keys:", Object.keys(updatedList[0]));
  console.log("Setting list:", updatedList);
if (updatedList.length > 0) {
  console.log("First record:", Object.keys(updatedList[0]));
}
}}

      >

        <div className='card'>
  <div className="flex">

 <div className="h-4rem bg-primary font-bold p-4 border-round">
       <label>Clinic Name</label>
            <InputText

              value={clinicName}
              autoComplete='off'
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Clinic Name"
              required
            />
    </div>
   <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
            <label>Clinic Address</label>
            <InputText

              autoComplete='off'
           value={clinicAddress}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter Address"
              required
            />
          </div>

          {/* Password */}
          <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
            <label>Contact Number</label>
            <InputText

              autoComplete='off'
              value={clinicContactNumber}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Enter Contact Number"
              required
            />
          </div>

          {/* Gender */}
          <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
            <label>Email Id</label>
            <InputText

              autoComplete='off'
              value={clinicEmail}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email Id"
              required
            />
          </div>


 <div className="flex-1 h-4rem bg-success font-bold text-center p-4 border-round mx-4 mt-5">
<Button type="submit" >

              Submit
            </Button>

 </div>


</div>

      </div>
              <div className="card">
  <DataTable value={list} tableStyle={{ minWidth: '50rem' }}>
  <Column
  header="Sr. No."
  body={(_, options) => options.rowIndex + 1}
  
/>

  <Column field="clinicName" header="Clinic Name" />
  <Column field="parmanentAddress" header="Clinic Address" />
  <Column field="clinicContactNumber" header="Contact Number" />
  <Column field="clinicEmail" header="Email" />
  <Column field="username" header="User Name" />
  <Column field="password" header="Password" />
</DataTable>
</div>
        </form>
    );
}


