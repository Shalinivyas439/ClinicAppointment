import { InputText } from 'primereact/inputtext';
import { useState } from 'react';

const AppointmentDatePicker = () => {
  const [appointmentDate, setAppointmentDate] = useState('');

  // आज की तारीख
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0]; // yyyy-mm-dd format

  // 7 दिन आगे की तारीख
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 7);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return (
    <InputText
      type="date"
      autoComplete="off"
      value={appointmentDate}
      onChange={(e) => setAppointmentDate(e.target.value)}
      required
      min={todayStr}   // आज से पहले disable
      max={maxDateStr} // आज से 7 दिन बाद तक limit
    />
  );
};

export default AppointmentDatePicker;
