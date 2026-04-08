import React from "react";
import PropTypes from "prop-types";

function RevenueCard({revenue}) {

  return (
    <div className="card">
      <h3>Total Revenue</h3>
      {/* Display revenue value */}
      <p>₹ {revenue}</p>
    </div>
  );
}

/* Props validation */
RevenueCard.propTypes = {
  revenue: PropTypes.number.isRequired
};
export default RevenueCard;