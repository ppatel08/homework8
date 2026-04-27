import React, { Component } from "react";
import godofwar from "./img/godofwar.jpg";

class GodOfWar extends Component {
  render() {
    return (
      <div>
        <h2>God of War Ragnarok</h2>
        <img src={godofwar} alt="God of War Ragnarok game cover" title="God of War Ragnarök" style={{maxWidth: "250px"}}/>
        <p>God of War Ragnarök is an action-adventure game developed by Santa Monica Studio and published by Sony Interactive Entertainment. Released in November 2022, it is the sequel to God of War (2018) and the ninth installment in the God of War series. The game follows Kratos and his son Atreus as they prepare for Ragnarök, the prophesied end of the world in Norse mythology.</p>
        <p>Source: <a href="https://en.wikipedia.org/wiki/God_of_War_Ragnar%C3%B6k">Wikipedia</a></p>
      </div>
    );
  }
}

export default GodOfWar;