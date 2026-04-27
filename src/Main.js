import React, { Component } from "react";
import { Routes, Route, NavLink, HashRouter } from "react-router-dom";
import SpiderMan from "./SpiderMan";
import GodOfWar from "./GodOfWar";
import LastOfUs from "./LastOfUs";

class Main extends Component {
  render() {
    return (
      <HashRouter>
        <div>
          <h1>My Favourite PlayStation 5 Games</h1>
          <ul className="header">
            <li><NavLink to="/">Miles Morales</NavLink></li>
            <li><NavLink to="/godofwar">God of War Ragnarok</NavLink></li>
            <li><NavLink to="/lastofus">The Last of Us Part I</NavLink></li>
          </ul>
          <div className="content">
            <Routes>
              <Route path="/" element={<SpiderMan/>}/>
              <Route path="/godofwar" element={<GodOfWar/>}/>
              <Route path="/lastofus" element={<LastOfUs/>}/>
            </Routes>
          </div>
        </div>
      </HashRouter>
    );
  }
}

export default Main;