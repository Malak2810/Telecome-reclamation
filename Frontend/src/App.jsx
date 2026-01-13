import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Client from "./pages/Client";
import Admin from "./pages/Admin";
import AdminDashboard from "./pages/AdminDashboard";
import Footer from "./components/Footer";
import ClientDashboard from "./pages/ClientDashboard"; // make sure you have this page
import ClientSignup from "./pages/ClientSignup";

function App() {
  const [page, setPage] = useState("home"); // home | clientLogin | adminLogin | clientDashboard | admindashboard
  const [userEmail, setUserEmail] = useState(""); 
  const [actor, setActor] = useState("guest"); // guest | client | admin

  const handleLogout = () => {
    setUserEmail("");
    setActor("guest");
    setPage("home");
    localStorage.removeItem("token");
    localStorage.removeItem("clientEmail");
    localStorage.removeItem("adminEmail");
  };

  return (
    <>
      <Navbar
        actor={actor}
        userEmail={userEmail}
        handleLogout={handleLogout}
        setPage={setPage} // pass setPage to Navbar buttons
      />

      {page === "home" && <Home setPage={setPage} />}
      {page === "clientSignup" && (
        <ClientSignup setPage={setPage} />
      )}
      {page === "clientLogin" && (
        <Client
          setPage={setPage}
          setUserEmail={setUserEmail}
          setActor={setActor}
        />
      )}
      {page === "adminLogin" && (
        <Admin
          setPage={setPage}
          setUserEmail={setUserEmail}
          setActor={setActor}
        />
      )}
      {page === "clientDashboard" && (
        <ClientDashboard
          setPage={setPage}
          userEmail={userEmail}
          setUserEmail={setUserEmail}
          setActor={setActor}
        />
      )}
      {page === "admindashboard" && (
        <AdminDashboard
          setPage={setPage}
          userEmail={userEmail}
          setUserEmail={setUserEmail}
          setActor={setActor}
        />
      )}

      

      <Footer />
    </>
  );
}

export default App;
