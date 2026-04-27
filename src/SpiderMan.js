import React, { Component } from "react";
import spiderman from "./img/spiderman2.jpg";

class SpiderMan extends Component {
  render() {
    return (
      <div>
        <h2>Marvel's Spider-Man: Miles Morales</h2>
        <img src={spiderman} alt="Spider-Man Miles Morales game cover" title="Marvel's Spider-Man: Miles Morales" style={{maxWidth: "250px"}}/>
        <p>Marvel's Spider-Man: Miles Morales is an action-adventure game developed by Insomniac Games and published by Sony Interactive Entertainment. Released in November 2020 as a PS5 launch title, the game follows Miles Morales as he embraces his new role as Spider-Man while protecting Harlem from a war between a powerful energy corporation and an army of criminals.</p>
        <p>Source: <a href="https://en.wikipedia.org/wiki/Marvel%27s_Spider-Man:_Miles_Morales">Wikipedia</a></p>
      </div>
    );
  }
}

export default SpiderMan;