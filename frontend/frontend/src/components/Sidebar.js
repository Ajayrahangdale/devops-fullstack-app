import React from "react";
import { FiHome, FiUsers, FiList, FiSettings } from "react-icons/fi";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="brand">
        <div className="logo-round">DF</div>
        <div>
          <div className="brand-title">DevOps</div>
          <div className="brand-sub">Fullstack App</div>
        </div>
      </div>

      <ul className="side-menu">
        <li className="active"><FiHome /> <span>Dashboard</span></li>
        <li><FiUsers /> <span>Users</span></li>
        <li><FiList /> <span>Tasks</span></li>
        <li><FiSettings /> <span>Settings</span></li>
      </ul>
    </div>
  );
}

export default Sidebar;
