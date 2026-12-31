
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./Pages/Auth/Signup";
import Login from "./Pages/Auth/Login";
import Landingpage from "./Pages/Landingpage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
