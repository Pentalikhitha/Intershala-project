import React from "react";
import { NavLink } from "react-router-dom";
import { School, PlusCircle, Building2 } from "lucide-react"; // icons
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      {/* Logo with icon */}
      <div className="logo">
  <School size={30} color="#f0c14b" />
  <span>SchoolApp</span>
</div>


      {/* Navigation Links */}
      <div className="nav-links">
        <NavLink
          to="/add-school"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <PlusCircle size={25} className="inline-icon" /> Add School
        </NavLink>

        <NavLink
          to="/show-schools"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <Building2 size={25} className="inline-icon" /> Show Schools
        </NavLink>
      </div>
    </nav>
  );
};

export default NavBar;
