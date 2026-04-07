import React from "react";

import RevenueCard from "../components/RevenueCard";

function Finance(props) {

  return (

    <div className="page">

      <h2>Finance Module</h2>

      {/* display total revenue*/}
      <div className="card">
        <h3>Total Revenue</h3>
        <p> Rs. {props.revenue}</p>
      </div>

    </div>

  );
}

export default Finance;