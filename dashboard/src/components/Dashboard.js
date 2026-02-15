import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";

const Dashboard = () => {
  return (
    <div className="main-layout">

      {/* TOP NAVBAR */}
      <div className="top-navbar">
        <div className="logo">ZERODHA</div>

        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/holdings">Holdings</Link>
          <Link to="/positions">Positions</Link>
          <Link to="/funds">Funds</Link>
          <Link to="/apps">Apps</Link>
        </div>

        <div className="user">USERID</div>
      </div>

      {/* BODY SECTION */}
      <div className="body-section">
        <div className="left-sidebar">
          <WatchList />
        </div>

        <div className="right-content">
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
          </Routes>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
