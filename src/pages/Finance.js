import React from "react";
import RevenueCard from "../components/RevenueCard";

function Finance(props) {
  return (
    <div className="page">
      <h2>Finance Module</h2>
      <RevenueCard revenue={props.revenue} />
      {/* apps-> finance -> revenuecard( props passing)*/}
    </div>

  );
}

export default Finance;