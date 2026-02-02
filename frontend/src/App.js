import { Route, Routes } from "react-router-dom";
import "./App.css";

import Main from "./views/Main";
import Home from "./views/home/Home";
import Dashboard from "./views/dashboard/Dashboard";
import About from "./views/about/About";
import SignIn from "./views/Auth/SignIn2";
import Signup from "./views/Auth/Signup";
import Try from "./views/try/try";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route index element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/try-it-out" element={<Try />} />
        <Route path="/about" element={<About />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
}

export default App;
