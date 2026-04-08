import React from "react";
import { Link } from "react-router-dom";
// Link is used to move between pages without refreshing

function Navbar() {

  const navStyle = {
    padding: "10px",
    backgroundColor: "#ddd"
  };//inline styling

  return (

    <div style={navStyle}>

      {/* Navigation links */}
      <Link to="/">Home</Link> | 

      <Link to="/sales">Sales</Link> | 

      <Link to="/inventory">Inventory</Link> | 

      <Link to="/finance">Finance</Link> | 

      <Link to="/about">About</Link>

    </div>

  );
}

export default Navbar;