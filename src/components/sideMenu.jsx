import styled from "styled-components";
import notepadIcon from "../assets/images/icons/menu/notepad-text.svg";
import dashboardIcon from "../assets/images/icons/menu/dashboard_icon.svg";
import usersIcon from "../assets/images/icons/menu/users.svg";
import calendarIcon from "../assets/images/icons/menu/calendar-clock.svg";
import settingsIcon from "../assets/images/icons/menu/settings.svg";
import chartBarIcon from "../assets/images/icons/menu/chart-bar.svg";
import bookIcon from "../assets/images/icons/menu/book-open.svg";
import brainIcon from "../assets/images/icons/menu/brain.svg";
import { Link } from "react-router-dom";
import pinkDashboardIcon from "../assets/images/icons/menu/pink icons/pink-dashboard_icon.svg";
import pinkCalendarIcon from "../assets/images/icons/menu/pink icons/pink-calendar-clock.svg";
import { useState } from "react";

const SideMenuContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  background-color: #ffffff;
  width: 400px;
  height: 100vh;
  border-right: 2px solid #f5f5f5;
  gap: 10px;
  padding-top: 70px;
`;

const MenuItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 15px;
  width: 330px;
  padding: 14px 18px;
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.3s ease;

  background-color: ${({ $selected, $hoverable }) =>
    $selected ? "#F9F6FF" : "transparent"};

  &:hover {
    background-color: ${({ $selected, $hoverable }) =>
      !$selected && $hoverable ? "#F9F6FF" : null};
  }
`;

const MenuIcon = styled.img`
  width: 22px;
  height: 22px;
  transition: all 0.3s ease;
`;

const MenuLabel = styled.span`
  font-family: "Poppins", sans-serif;
  font-size: 20px;
  font-weight: ${({ $selected, $hovered }) =>
    $selected || $hovered ? "600" : "400"};
  color: ${({ $inactive, $selected, $hovered }) =>
    $inactive
      ? "#C1C1C1"
      : $selected || $hovered
      ? "#C57AF9"
      : "#686B72"};
  transition: color 0.3s ease, font-weight 0.3s ease;
`;

function SideMenu() {
  const [hoveredDashboard, setHoveredDashboard] = useState(false);
  const [hoveredSessions, setHoveredSessions] = useState(false);

  const [selectedItem, setSelectedItem] = useState("dashboard"); // default selected

  return (
    <SideMenuContainer>
      {/* Dashboard */}
      <MenuItem
        to="/dashboard"
        $hoverable={true}
        $selected={selectedItem === "dashboard"}
        onMouseEnter={() => setHoveredDashboard(true)}
        onMouseLeave={() => setHoveredDashboard(false)}
        onClick={() => setSelectedItem("dashboard")}
      >
        <MenuIcon
          src={
            selectedItem === "dashboard" || hoveredDashboard
              ? pinkDashboardIcon
              : dashboardIcon
          }
          alt="Dashboard Icon"
        />
        <MenuLabel
          $selected={selectedItem === "dashboard"}
          $hovered={hoveredDashboard}
        >
          Dashboard
        </MenuLabel>
      </MenuItem>

      <MenuItem>
        <MenuIcon src={notepadIcon} alt="Notepad Icon" />
        <MenuLabel>Note Management</MenuLabel>
      </MenuItem>

      {/* Sessions */}
      <MenuItem
        to="/sessions"
        $hoverable={true}
        $selected={selectedItem === "sessions"}
        onMouseEnter={() => setHoveredSessions(true)}
        onMouseLeave={() => setHoveredSessions(false)}
        onClick={() => setSelectedItem("sessions")}
      >
        <MenuIcon
          src={
            selectedItem === "sessions" || hoveredSessions
              ? pinkCalendarIcon
              : calendarIcon
          }
          alt="Sessions Icon"
        />
        <MenuLabel $selected={selectedItem === "sessions"} $hovered={hoveredSessions}>
          Sessions
        </MenuLabel>
      </MenuItem>

      <MenuItem>
        <MenuIcon src={usersIcon} alt="Clients Icon" />
        <MenuLabel>Clients</MenuLabel>
      </MenuItem>

      <MenuItem>
        <MenuIcon src={brainIcon} alt="Brain Icon" />
        <MenuLabel $inactive={true}>Clinical Insights</MenuLabel>
      </MenuItem>

      <MenuItem>
        <MenuIcon src={chartBarIcon} alt="Analytics Icon" />
        <MenuLabel $inactive={true}>Analytics</MenuLabel>
      </MenuItem>

      <MenuItem>
        <MenuIcon src={bookIcon} alt="Book Icon" />
        <MenuLabel $inactive={true}>CE Generation</MenuLabel>
      </MenuItem>

      <MenuItem>
        <MenuIcon src={settingsIcon} alt="Settings Icon" />
        <MenuLabel>Account</MenuLabel>
      </MenuItem>
    </SideMenuContainer>
  );
}

export default SideMenu;