// import React, { useState } from "react";
// import FullCalendar from "@fullcalendar/react";
// import dayGridPlugin from "@fullcalendar/daygrid";
// import interactionPlugin from "@fullcalendar/interaction";
// import { Dialog } from "primereact/dialog";
// import { InputText } from "primereact/inputtext";
// import { Button } from "primereact/button";
// import { InputTextarea } from "primereact/inputtextarea";
// // PrimeReact Calendar और Dropdown को Import करें
// import { Calendar } from "primereact/calendar";
// import { Dropdown, type DropdownChangeEvent } from "primereact/dropdown";
// import type { FormEvent } from "primereact/ts-helpers";

// // Event Color Options
// const eventColors = [
//   { label: 'Company A', value: '#f8bbd0' }, // Pink-ish
//   { label: 'Company B', value: '#c5cae9' }, // Purple-ish
//   { label: 'Project X', value: '#a5d6a7' }, // Green-ish
//   { label: 'Meeting', value: '#f28b82' },    // Red-ish
// ];

// export default function CustomCalendar() {
//   const [events, setEvents] = useState([
//     { title: "Maecenas Pulvinar", start: "2022-05-11", color: "#f28b82" },
//     { title: "Aenean Lectus", start: "2022-05-18", end: "2022-05-21", color: "#f8bbd0" },
//     { title: "4p Nam Ultrices", start: "2022-05-24", color: "#c5cae9" },
//     { title: "1p Nec Euismod", start: "2022-05-25", color: "#c5cae9" },
//     { title: "Donec Vitae", start: "2022-05-29", color: "#f8bbd0" },
//   ]);

//   const [dialogVisible, setDialogVisible] = useState(false);
  
//   // New State for all event fields (image_f0aab7.png के अनुसार)
//   const [eventData, setEventData] = useState({
//     title: '',
//     location: '',
//     description: '',
//     startDate: null,
//     endDate: null,
//     color: eventColors[0].value, // Default color
//   });

//   // Calendar date click handler
//   const handleDateClick = (info: { dateStr: string | number | Date; }) => {
//     // Dialog खोलने पर StartDate को क्लिक की गई date पर सेट करें
//     setEventData({
//       title: '',
//       location: '',
//       description: '',
//       startDate: new Date(info.dateStr), // FullCalendar से मिली string को Date object में बदलें
//       endDate: null,
//       color: eventColors[0].value,
//     });
//     setDialogVisible(true);
//   };

//   // Input change handler for all text and dropdown fields
//   const onInputChange = (e: React.ChangeEvent<HTMLTextAreaElement> | DropdownChangeEvent | React.ChangeEvent<HTMLInputElement>, name: string) => {
//     setEventData((prev) => ({ ...prev, [name]: e.target.value }));
//   };

//   // Date change handler for Calendar fields
//   const onDateChange = (e: FormEvent<Date, React.SyntheticEvent<Element, Event>>, name: string) => {
//     setEventData((prev) => ({ ...prev, [name]: e.value }));
//   };
  
//   // Save Event
//   const saveEvent = () => {
//     if (!eventData.title || !eventData.startDate) {
//       alert("Please enter a Title and Start Date!");
//       return;
//     }

//     // New event object FullCalendar format में
//     const newEvent = {
//       title: eventData.title,
//       start: eventData.startDate.toISOString().split('T')[0], // FullCalendar को YYYY-MM-DD फॉर्मेट चाहिए
//       end: eventData.endDate ? eventData.endDate.toISOString().split('T')[0] : null,
//       // FullCalendar event में description और location को भी जोड़ सकते हैं
//       description: eventData.description,
//       location: eventData.location,
//       color: eventData.color,
//     };

//     setEvents((prev) => [...prev, newEvent]);
    
//     // Reset state and close dialog
//     setEventData({
//       title: '',
//       location: '',
//       description: '',
//       startDate: null,
//       endDate: null,
//       color: eventColors[0].value,
//     });
//     setDialogVisible(false);
//   };

//   return (
//     <div className="card p-4">
//       <h3>Calendar</h3>
//       <FullCalendar
//         plugins={[dayGridPlugin, interactionPlugin]}
//         initialView="dayGridMonth"
//         headerToolbar={{
//           left: "prev,next today",
//           center: "title",
//           right: "dayGridMonth,dayGridWeek,dayGridDay"
//         }}
//         dateClick={handleDateClick}
//         events={events}
//         height="auto"
//       />

//       <Dialog
//         header="New Event"
//         visible={dialogVisible}
//         onHide={() => setDialogVisible(false)}
//         style={{ width: "40vw" }}
//         modal
//       >
//         <div className="p-fluid p-formgrid p-grid">
          
//           {/* Title and Location in one row */}
//           <div className="p-field p-col-12 p-md-6">
//             <label htmlFor="title">Title</label>
//             <div className="p-inputgroup">
//               <span className="p-inputgroup-addon">
//                 <i className="pi pi-pencil"></i>
//               </span>
//               <InputText 
//                 id="title" 
//                 placeholder="Title"
//                 value={eventData.title}
//                 onChange={(e) => onInputChange(e, 'title')}
//               />
//             </div>
//           </div>

//           <div className="p-field p-col-12 p-md-6">
//             <label htmlFor="location">Location</label>
//             <div className="p-inputgroup">
//               <span className="p-inputgroup-addon">
//                 <i className="pi pi-map-marker"></i>
//               </span>
//               <InputText 
//                 id="location" 
//                 placeholder="Location"
//                 value={eventData.location}
//                 onChange={(e) => onInputChange(e, 'location')}
//               />
//             </div>
//           </div>

//           {/* Event Description (full width) */}
//           <div className="p-field p-col-12">
//             <label htmlFor="description">Event Description</label>
//             <InputTextarea
//               id="description" 
//               rows={4} 
//               cols={30} 
//               autoResize
//               value={eventData.description}
//               onChange={(e) => onInputChange(e, 'description')}
//             />
//           </div>

//           {/* Start Date and End Date in one row */}
//           <div className="p-field p-col-12 p-md-6">
//             <label htmlFor="startDate">Start Date</label>
//             {/* Calendar component for date and time selection */}
//             <Calendar 
//               id="startDate" 
//               value={eventData.startDate} 
//               onChange={(e) => onDateChange(e, 'startDate')} 
//               showTime 
//               hourFormat="24"
//               dateFormat="mm/dd/yy"
//               placeholder="MM/DD/YYYY HH:MM"
//             />
//           </div>

//           <div className="p-field p-col-12 p-md-6">
//             <label htmlFor="endDate">End Date</label>
//             {/* Calendar component for date and time selection */}
//             <Calendar 
//               id="endDate" 
//               value={eventData.endDate} 
//               onChange={(e) => onDateChange(e, 'endDate')} 
//               showTime 
//               hourFormat="24"
//               dateFormat="mm/dd/yy"
//               placeholder="MM/DD/YYYY HH:MM"
//             />
//           </div>

//           {/* Color Dropdown (full width) */}
//           <div className="p-field p-col-12">
//             <label htmlFor="color">Color</label>
//             <Dropdown 
//               id="color" 
//               value={eventData.color} 
//               options={eventColors} 
//               optionLabel="label" // Dropdown में label दिखाएगा
//               optionValue="value" // State में value (color code) को सेव करेगा
//               onChange={(e) => onInputChange(e, 'color')} 
//               placeholder="Select Color"
//             />
//           </div>

//         </div>

//         {/* Save Button */}
//         <div className="p-dialog-footer p-mt-4 p-d-flex p-jc-end">
//           <Button 
//             label="Save" 
//             icon="pi pi-check" 
//             onClick={saveEvent} 
//             className="p-button-primary" 
//           />
//         </div>
//       </Dialog>
//     </div>
//   );
// }