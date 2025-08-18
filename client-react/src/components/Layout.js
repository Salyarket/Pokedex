import IfConnectedUser from "../auth/IfConnectedUser.js";
import Logo from "../components/Logo.js";
import Navigation from "../components/Navigation.js";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="layout-container">
      <Logo />
      <IfConnectedUser />
      <Navigation />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
