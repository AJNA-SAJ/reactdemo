import React from "react";
import PropTypes from "prop-types";

function RevenueCard(props) {

  return (

    <div className="card">

      <h3>Total Revenue</h3>

      {/* Display revenue value */}
      <p>₹ {props.revenue}</p>

    </div>

  );
}

/* Props validation */
RevenueCard.propTypes = {
  revenue: PropTypes.number
};

export default RevenueCard;