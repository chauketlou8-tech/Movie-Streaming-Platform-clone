import { Routes, Route } from "react-router-dom";
import Authentication from "./pages/Authentication.jsx"
import AdminDashboard from "./pages/AdminDashboard.jsx";
import { useState } from "react";


function App() {

    const [loginAttempts, setLoginAttempts] = useState(0);

  return (
      <Routes>
          <Route path="/" element={<Authentication setLoginAttempts={setLoginAttempts}/>} />
          <Route path="/Authentication" element={<Authentication setLoginAttempts={setLoginAttempts}/>} />
          <Route path="/AdminDashboard" element={<AdminDashboard loginAttempts={loginAttempts}/>} />
      </Routes>
  )
}

export default App
