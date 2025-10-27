// import  { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";


  

//   const handleChange = (field, value) => {
//     setFormData({ ...formData, [field]: value });
//   };

//   const handleSubmit() {
//     e.preventDefault();
//     console.log(formData);
//     alert("Registration successful!");
//   };
export default function FormLayoutDemo(){
 return (
    <div className="flex justify-content-center align-items-center min-h-screen bg-gray-100">
      <Card title="User Registration" className="shadow-4 p-5 w-full sm:w-8 md:w-6 lg:w-4">
        <form className="p-fluid">
          {/* Full Name */}
          <div className="field mb-3">
            <label htmlFor="fullName">Full Name</label>
            <InputText
              id="fullName"
            //   value={formData.fullName}
              //onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Email */}
          <div className="field mb-3">
            <label htmlFor="email">Email</label>
            <InputText
              id="email"
              type="email"
             // value={formData.email}
              //onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div className="field mb-3">
            <label htmlFor="password">Password</label>
            <Password
              id="password"
              //value={formData.password}
              //onChange={(e) => handleChange("password", e.target.value)}
              toggleMask
              feedback={false}
              placeholder="Enter password"
              required
            />
          </div>

          {/* Gender */}
          <div className="field mb-3">
            <label htmlFor="gender">Gender</label>
            <Dropdown
              id="gender"
              //value={formData.gender}
              //options={genderOptions}
              //onChange={(e) => handleChange("gender", e.value)}
              placeholder="Select Gender"
              required
            />
          </div>

          <Divider />

          <Button label="Register" icon="pi pi-check" className="p-button-success w-full" type="submit" />
        </form>
      </Card>
    </div>
  );
}
 

