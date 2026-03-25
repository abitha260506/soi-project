import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddItem from "./pages/AddItem";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import Home from "./pages/Home";
function App() {

  // 🔥 function instead of constant
  const isLoggedIn = () => {
    return localStorage.getItem("token");
  };

  return (
    <Router>
      <Routes>

       {/* ✅ HOME (NO REDIRECT HERE) */}
        <Route
          path="/"
          element={isLoggedIn() ? <Home /> : <Navigate to="/login" />}
        />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={isLoggedIn() ? <Dashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/add-item"
          element={isLoggedIn() ? <AddItem /> : <Navigate to="/login" />}
        />
        <Route path="/report-lost" element={<ReportLost />} />
<Route path="/report-found" element={<ReportFound />} />

      </Routes>
    </Router>
  );
}

export default App;