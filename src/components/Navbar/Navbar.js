import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import { FaUser } from "react-icons/fa6";

function Navbar() {
  const location = useLocation();

  return (
    <>
      <div className="navbar" id="navbar">
        <div className="collegeName">MODERN COLLEGE DHARMAGARH</div>
        <div className="linkContainer">
          <div className={`linkHolders ${location.pathname === "/" ? "selected" : ""}`}>
            <Link to="/">Home</Link>
          </div>
          <div className={`linkHolders ${location.pathname.startsWith("/library")
             || location.pathname.startsWith("/book")
             || location.pathname.startsWith("/user") ? "selected" : ""}`}>
            <Link to="/library">Library</Link>
          </div>
          <div className={`linkHolders ${location.pathname.startsWith("/fee")
             || location.pathname.startsWith("/collegeStudent")
             || location.pathname.startsWith("/schoolStudent") ? "selected" : ""}`}>
            <Link to="/fee">Fee</Link>
          </div>
          <div className={`linkHolders ${location.pathname.startsWith("/mis")
             || location.pathname.startsWith("/staff") ? "selected" : ""}`}>
            <Link to="/mis">MIS</Link>
          </div>
          <div className={`linkHolders ${location.pathname.startsWith("/inventory")
             || location.pathname.startsWith("/lab")
             || location.pathname.startsWith("/item") ? "selected" : ""}`}>
            <Link to="/inventory">Inventory</Link>
          </div>
          <div className={`linkHolders ${location.pathname.startsWith("/profile") ? "selected" : ""}`}>
            <Link to="/profile"><FaUser/></Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
