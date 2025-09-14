import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserTie,
  FaUsersCog,
  FaClipboardList,
  FaCalendarAlt,
  FaBuilding,
  FaFileAlt,
  FaChartBar,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";  
import "../../styles/common/Sidebar.css";

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth(); 

  // Base navItems
  const navItems = [
    { path: "/applications", label: "Applications", icon: <FaClipboardList /> },
    { path: "/interviews/schedule", label: "Interviews", icon: <FaCalendarAlt /> },
    { path: "/companies", label: "Companies", icon: <FaBuilding /> },
    { path: "/documents", label: "Documents", icon: <FaFileAlt /> },
    { path: "/analytics/applications", label: "Analytics", icon: <FaChartBar /> },
  ];

  // Role-based dashboards
  const roleDashboards = {
    candidate: { path: "/candidate", label: "Candidate Dashboard", icon: <FaTachometerAlt /> },
    counselor: { path: "/counselor", label: "Counselor Dashboard", icon: <FaUserTie /> },
    admin: { path: "/admin", label: "Admin Dashboard", icon: <FaUsersCog /> },
  };

  // Build menu dynamically
  const menuItems = user?.role
    ? [roleDashboards[user.role], ...navItems] // show only logged-in role dashboard
    : [];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">MyPortal</div>
      <nav>
        <ul className="sidebar-nav">
          {menuItems.map((item) => (
            <li
              key={item.path}
              className={location.pathname === item.path ? "active" : ""}
            >
              <Link to={item.path}>
                <span className="icon">{item.icon}</span>
                <span className="label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
