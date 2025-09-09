import { Route, Routes, useLocation } from 'react-router';
import './App.css';
import Home from './components/Home/Home/Home';
import Navbar from './components/GlobalComponents/Navbar/Navbar';
import Protfolio from './components/RoutingPath/Protfolio/Protfolio';
import Team from './components/RoutingPath/Team/Team';
import Contact from './components/RoutingPath/Contact/Contact';
import Dashboard from './components/DashboardSection/Dashboard/Dashboard';
import Order from './components/DashboardSection/Order/Order';
import DashServices from './components/DashboardSection/Services/DashServices';
import Review from './components/DashboardSection/Review/Review';
import ServicesList from './components/DashboardSection/Admin-sectioin/ServicesList/ServicesList';
import AddServices from './components/DashboardSection/Admin-sectioin/AddServices/AddServices';
import MakeAdmin from './components/DashboardSection/Admin-sectioin/MakeAdmin/MakeAdmin';
import { createContext, useEffect, useState } from 'react';
import Login from './components/Authenticatioin/Login/Login';
import ProtectedRoute from './components/Authenticatioin/ProtectedRoute/ProtectedRoute';
import { decodeToken } from "react-jwt";

export const getId = createContext()

function App() {
  const [admin, setAdmin] = useState(false)
  const location = useLocation();
  const [clickId, setClickId] = useState(null)

  const token = localStorage.getItem("token");
  const myDecodedToken = token ? decodeToken(token) : null;

  useEffect(() => {
    if (myDecodedToken?.email) {
      fetch("https://cretive-agency-server.onrender.com/admin-or-client/" + myDecodedToken.email)
        .then(res => res.json())
        .then(data => {
          if (data) {
            setAdmin(data);
          }
        })
        .catch(err => console.error("Fetch Error:", err));
    }
  }, [myDecodedToken?.email]);



  // je path a Navbar dekhate hobe na
  const hideNavbarOn = ["/dashboard", "/login"];
  const shouldHideNavbar = hideNavbarOn.some(path => location.pathname === path || location.pathname.startsWith(path + "/"));
  return (
    <getId.Provider value={[clickId, setClickId]}>
      {
        !shouldHideNavbar && <Navbar />
      }

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/protfolio' element={<Protfolio />} />
        <Route path='/team' element={<Team />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />


        <Route path='/dashboard' element={
          <ProtectedRoute>
            <Dashboard admin={admin} />
          </ProtectedRoute>
        }
        >
          {
            admin ? (
              <>
                <Route index element={<ServicesList />} />
                <Route path='admin-section/add-service' element={<AddServices />} />
                <Route path='admin-section/make-admin' element={<MakeAdmin />} />
              </>
            ) : (
              <>
                <Route index element={<Order />} />
                <Route path='service' element={<DashServices />} />
                <Route path='review' element={<Review />} />
              </>
            )
          }

        </Route>
      </Routes>
    </getId.Provider>
  );
}

export default App;
