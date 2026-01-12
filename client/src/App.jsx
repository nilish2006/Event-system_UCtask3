import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import RegisterClub from "./components/Club/RegisterClub";
import ClubLogin from "./components/Club/ClubLogin";
import ClubOtp from "./components/Club/ClubOtp";
import AddEvent from "./components/Club/AddEvent";
import MyEvents from "./components/Club/MyEvents";
import ClubInfo from "./components/Club/ClubInfo";
import GetResponses from "./components/Club/GetResponses";
import StudentRegister from "./components/student/StudentRegister";
import StudentLogin from "./components/student/StudentLogin";
import StudentOtp from "./components/student/StudentOtp";
import RegisterEvent from "./components/student/RegisterEvent";
import StudentInfo from "./components/student/StudentInfo";
import AdminLogin from "./components/admin/AdminLogin";
import AdminClubApproval from "./components/admin/AdminClubApproval";
import GetEvents from "./components/events/GetEvents";
import RegistrationList from "./components/events/RegistrationList";

const App = () => {
  return (
    <div>
      <Navbar />

      <main style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<h2>Welcome to Club & Event Management System</h2>} />

     
          <Route path="/clubs/register" element={<RegisterClub />} />
          <Route path="/clubs/login" element={<ClubLogin />} />
          <Route path="/clubs/otp" element={<ClubOtp />} />
          <Route path="/clubs/add-event" element={<AddEvent />} />
          <Route path="/clubs/my-events" element={<MyEvents />} />
          <Route path="/clubs/info" element={<ClubInfo />} />
          <Route path="/clubs/event-responses/:eventId" element={<GetResponses />} />

      
          <Route path="/student/register" element={<StudentRegister />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/otp" element={<StudentOtp />} />
          <Route path="/student/register-event/:eventId" element={<RegisterEvent />} />
          <Route path="/student/info" element={<StudentInfo />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/clubs" element={<AdminClubApproval />} />

       
          <Route path="/events" element={<GetEvents />} />
          <Route path="/events/:eventId/registrations" element={<RegistrationList />} />

         
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
