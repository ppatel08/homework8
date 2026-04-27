import React, { Component } from "react";
import lastofus from "./img/lastofus.jpg";

class LastOfUs extends Component {
  render() {
    return (
      <div>
        <h2>The Last of Us Part I</h2>
        <img src={lastofus} alt="The Last of Us Part I game cover" title="The Last of Us Part I" style={{maxWidth: "250px"}}/>
        <p>The Last of Us Part I is an action-adventure game developed by Naughty Dog and published by Sony Interactive Entertainment. Released in September 2022, it is a full remake of the original 2013 game rebuilt from the ground up for PlayStation 5. The game follows Joel, a hardened survivor, and Ellie, a teenage girl who may be the key to a cure, as they journey across a post-apocalyptic United States.</p>
        <p>Source: <a href="https://en.wikipedia.org/wiki/The_Last_of_Us_Part_I">Wikipedia</a></p>
      </div>
    );
  }
}

export default LastOfUs;