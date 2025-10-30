import { useState, useEffect } from "react";
import { Dropdown } from "primereact/dropdown";
import { get } from "../Shared/Components/api";

interface DayItem {
  dayID: number;
  dayName: string;
}
interface Props {
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function DaysDropdown({ value, onChange }: Props) {
  const [days, setDays] = useState<DayItem[]>([]);

  useEffect(() => {
    const fetchDays = async () => {
      try {
        const response = await get<DayItem[]>("ClinicTiming/GetDaysData");
        console.log("API Response:", response);
        if (Array.isArray(response)) {
                setDays(response);

        }
      } catch (error) {
        console.error("Error fetching clinics:", error);
      }
    };

    fetchDays();
  }, []);

  return (
    
    <Dropdown
      value={value}
      onChange={(e) => onChange(e.value)}
      options={days}
      optionLabel="dayName"
      optionValue="dayID"
      placeholder="Select Days"
      className="w-full md:w-14rem"
    />
  );
}
