import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FaHome,
  FaCube,
  FaUserCog,
  FaChartBar,
  FaTools,
  FaBell,
  FaUsers,
  FaCog,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith("/settings")) {
      setIsSettingsOpen(true);
    }
  }, [location.pathname]);

  const toggleSettings = () => setIsSettingsOpen(!isSettingsOpen);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-logo">MyVego</h2>
        <p className="sidebar-subtitle">Admin VEGO</p>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/dashboard" className="sidebar-link">
            <FaHome /> Overview
          </NavLink>
        </li>
        <li>
          <NavLink to="/lockers" className="sidebar-link">
            <FaCube /> My Lockers
          </NavLink>
        </li>
        <li>
          <NavLink to="/admins" className="sidebar-link">
            <FaUserCog /> Admins
          </NavLink>
        </li>
        <li>
          <NavLink to="/revenue" className="sidebar-link">
            <FaChartBar /> Revenue
          </NavLink>
        </li>
        <li>
          <NavLink to="/maintenance" className="sidebar-link">
            <FaTools /> Maintenance
          </NavLink>
        </li>
        <li>
          <NavLink to="/notifications" className="sidebar-link">
            <FaBell /> Notifications
          </NavLink>
        </li>
        <li>
          <NavLink to="/users" className="sidebar-link">
            <FaUsers /> Users
          </NavLink>
        </li>

        {/* SETTINGS SECTION */}
        <li onClick={toggleSettings} className="settings-toggle-wrapper">
          <div className="sidebar-link settings-toggle">
            <span>
              <FaCog /> Settings
            </span>
            {isSettingsOpen ? <FaChevronDown /> : <FaChevronRight />}
          </div>
        </li>

        {isSettingsOpen && (
          <>
            <li>
              <NavLink to="/settings/system-settings" className="sidebar-link">
                System Settings
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings/pricing" className="sidebar-link">
                Pricing
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings/warranty-policy" className="sidebar-link">
                Warranty Policy
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings/terms-of-use" className="sidebar-link">
                Terms of Use
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings/about-us" className="sidebar-link">
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings/privacy-policy" className="sidebar-link">
                Privacy Policy
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;
