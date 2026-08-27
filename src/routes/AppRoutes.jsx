import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Splash from '../pages/Splash';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import TicketList from '../pages/TicketList';
import TicketDetails from '../pages/TicketDetails';
import AddTicket from '../pages/AddTicket';
import TaskList from '../pages/TaskList';
import TaskDetails from '../pages/TaskDetails';
import AssetList from '../pages/AssetList';
import AssetDetails from '../pages/AssetDetails';
import Notifications from '../pages/Notifications';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import ServerStatus from '../pages/ServerStatus';
import KnowledgeBase from '../pages/KnowledgeBase';
import SoftwareInventory from '../pages/SoftwareInventory';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tickets" element={<TicketList />} />
        <Route path="/tickets/:id" element={<TicketDetails />} />
        <Route path="/add-ticket" element={<AddTicket />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
        <Route path="/assets" element={<AssetList />} />
        <Route path="/assets/:id" element={<AssetDetails />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/server-status" element={<ServerStatus />} />
        <Route path="/knowledge-base" element={<KnowledgeBase />} />
        <Route path="/software-inventory" element={<SoftwareInventory />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
