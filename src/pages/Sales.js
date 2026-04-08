import React, { useEffect } from "react";
import OrderForm from "../components/OrderForm";

function Sales(props) {

  // Lifecycle Example
  // Runs when component loads and whenever orders change
  //demonstartes hooks
  useEffect(() => {
    console.log("Sales module loaded or updated.");
  }, [props.orders]);

  return (

    <div className="page">

      <h2>Sales Module</h2>

      {/* Display number of orders */}
      <p>Total Orders: {props.orders}</p>
      {/*USE OF PROPS*/}
      {/* Order creation component */}
      <OrderForm placeOrder={props.placeOrder} />
    </div>
  );
}

export default Sales;