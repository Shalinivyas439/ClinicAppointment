import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
// import { Card } from 'primereact/card';
// import { Divider } from 'primereact/divider';
import { post,get } from '../Shared/Components/api';
import  {  useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import 'primeflex/primeflex.scss';
 interface PatientItem {
  id: number;
  patientName: string;
  age: number;
  ContactNumber: string;
  emailID: string;
  username: string;
  password: string;
}

   export default function PatientRegistration() {
     const [patientName, setName] = useState("");
      const [age, setAge] = useState("");
      const [contactNumber, setContact] = useState("");
      const [emailID, setEmail] = useState("");
      const [list, setList] = useState<PatientItem[]>([]);
  //const navigate = useNavigate();
useEffect(() => {
  const fetchData = async () => {
    try {
      // ✅ Tell TypeScript what type the API will return
      const response = await get<PatientItem[]>("PatientRegistration/GetAllPatientData");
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
   patientName,
    age,
    contactNumber,
    emailID,
    IsActive: true
  };

  await post("PatientRegistration/InsertPatientData", data);
  alert("Clinic saved successfully.");

  // ✅ Optionally refresh the table
  const updatedList = await get<PatientItem[]>("PatientRegistration/GetAllPatientData");
  setList(updatedList);
  console.log("Response keys:", Object.keys(updatedList[0]));
  console.log("Setting list:", updatedList);
if (updatedList.length > 0) {
  console.log("First record:", Object.keys(updatedList[0]));
}
}}

      >
        <>
           <div className='card'>
  <div className="flex">
   
 <div className="h-4rem bg-primary font-bold p-4 border-round">
       <label>Patient Name</label>
            <InputText
              
              value={patientName}
              autoComplete='off'
              onChange={(e) => setName(e.target.value)} 
              placeholder="Enter Patient Name"
              required
            />
    </div>
   <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
            <label>Patient Age</label>
            <InputText
              
              autoComplete='off'
           value={age}
              onChange={(e) => setAge(e.target.value)} 
              placeholder="Enter Age"
              required
            />
          </div>

         
          <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
            <label>Contact Number</label>
            <InputText
              
              autoComplete='off'
              value={contactNumber}
              onChange={(e) => setContact(e.target.value)} 
              placeholder="Enter Contact Number"
              required
            />
          </div>

          {/* Gender */}
          <div className="h-4rem bg-primary font-bold p-4 border-round mx-4">
            <label>Patient Email Id</label>
            <InputText     
              autoComplete='off'
              value={emailID}
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter Email Id"
              required
            />
          </div>

         
 <div className="flex-1 bg-primary font-bold text-center p-4 border-round mx-5 mt-5">
<Button type="submit">
              
              Submit
            </Button>
            </div>
             <div className="flex-1 bg-primary font-bold text-center p-4 border-round mx-4 mt-5">
   <Button type="reset">
              
              Clear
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
  <Column field="patientName" header="Patient Name" />
  <Column field="age" header="Age" />
  <Column field="contactNumber" header="Contact Number" />
  <Column field="emailID" header="Email" />
  <Column field="username" header="User Name" />
  <Column field="password" header="Password" />
</DataTable>
</div>

        </>
     

        

        </form>
    );
}


 