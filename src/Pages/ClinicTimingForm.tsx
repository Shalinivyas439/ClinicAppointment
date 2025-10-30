import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { post,get } from "../Shared/Components/api";
import ClinicDropdown from "../Components/ClinicDropdown";
import DaysDropdown from "../Components/DropdownOfDays";
import 'primeflex/primeflex.scss';
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
 interface ClinicTiming {
    id: number;
    clinicName: string;
    dayName: string;
    openingTime: string;
    closingTime: string;
       
  }
export default function ClinicTiming() {
  const [clinicID, setClinicID] = useState<number | null>(null);
  const [dayID, setDays] = useState<number | null>(null);
  const [openingTime, setOpeningTime] = useState<string>("");
  const [closingTime, setClosingTime] = useState<string>("");
  const [list, setList] = useState<ClinicTiming[]>([]);
useEffect(() => {
  const fetchData = async () => {
    try {
      // ✅ Tell TypeScript what type the API will return
      const response = await get<ClinicTiming[]>("ClinicTiming/GetAllClinicTiming");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!clinicID || !dayID || !openingTime || !closingTime) {
      alert("Please fill all fields.");
      return;
    }

    const formatTime = (time: string) => {
      const [hourStr, minute] = time.split(":");
      let hour = parseInt(hourStr, 10);
      const ampm = hour >= 12 ? "PM" : "AM";
      hour = hour % 12 || 12;
      return `${hour.toString().padStart(2, "0")}:${minute} ${ampm}`;
    };

    const data = {
      ClinicID: clinicID,
      DayID: dayID,
      OpeningTime: formatTime(openingTime),
      ClosingTime: formatTime(closingTime),
    };

    await post("ClinicTiming/InsertClinicTiming", data);
    alert("Clinic Timing Inserted successfully.");
    const updatedList = await get<ClinicTiming[]>("ClinicTiming/GetAllClinicTiming");
      setList(updatedList);
      console.log("Response keys:", Object.keys(updatedList[0]));
      console.log("Setting list:", updatedList);
    if (updatedList.length > 0) {
      console.log("First record:", Object.keys(updatedList[0]));
    }
  };

  return (

    <form className="p-fluid" autoComplete="off" onSubmit={handleSubmit}>
      <div className="card">
        <div className="flex">
          <div className="h-4rem bg-primary font-bold p-4 border-round">
            <label>Clinic Name</label>
            <ClinicDropdown value={clinicID} onChange={setClinicID} />
          </div>

          <div className="h-4rem bg-primary font-bold p-4 border-round">
            <label>Day of Week</label>
            <DaysDropdown value={dayID} onChange={setDays} />
          </div>

          <div className="h-4rem bg-primary font-bold p-4 border-round">
            <label>Opening Time</label>
            <InputText
              type="time"
              value={openingTime}
              onChange={(e) => setOpeningTime(e.target.value)}
              required
            />
          </div>

          <div className="h-4rem bg-primary font-bold p-4 border-round">
            <label>Closing Time</label>
            <InputText
              type="time"
              value={closingTime}
              onChange={(e) => setClosingTime(e.target.value)}
              required
            />
          </div>

         <div className="flex-1 h-4rem bg-success font-bold text-center p-4 border-round mx-4 mt-5">
            <Button type="submit">Submit</Button>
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
        <Column field="dayName" header="Day Of Week" />
        <Column field="openingTime" header="Opening Time" />
        <Column field="closingTime" header="Closing Time" />
        
      </DataTable>
      </div>
    </form>
  );
}
