import { useState, useEffect } from "react";
import { Dropdown } from "primereact/dropdown";
import { get } from "../Shared/Components/api";

interface PatientItem {
  patientID: number;
  patientName: string;
}
interface Props {
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function PaitentDropdown({ value, onChange }: Props) {
  const [patients, setPatients] = useState<PatientItem[]>([]);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const response = await get<PatientItem[]>("ClinicTiming/GetPatientData");
        console.log("API Response:", response);
        if (Array.isArray(response)) {
                setPatients(response);

        }
      } catch (error) {
        console.error("Error fetching clinics:", error);
      }
    };

    fetchClinics();
  }, []);

  return (
    <Dropdown
      value={value}
      onChange={(e) => onChange(e.value)}
      options={patients}
      optionLabel="patientName"
      optionValue="patientID"
      placeholder="Select Patient Name"
      className="w-full md:w-14rem"
    />
  );
}
