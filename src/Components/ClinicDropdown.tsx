import { useState, useEffect } from "react";
import { Dropdown } from "primereact/dropdown";
import { get } from "../Shared/Components/api";
import 'primeflex/primeflex.scss';
interface ClinicItem {
  clinicID: number;
  clinicName: string;
}
interface Props {
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function ClinicDropdown({ value, onChange }: Props) {
  const [clinics, setClinics] = useState<ClinicItem[]>([]);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const response = await get<ClinicItem[]>("ClinicTiming/GetClinicData");
        console.log("API Response:", response);
        if (Array.isArray(response)) {
                setClinics(response);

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
      options={clinics}
      optionLabel="clinicName"
      optionValue="clinicID"
      placeholder="Select Clinic"
      className="w-full md:w-14rem"
    />
  );
}
