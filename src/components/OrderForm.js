import React,{ useState } from "react";

function OrderForm(props) {
    const[product,setProduct]=useState("keyboard");
    //stores selectedproduct and changes when dropdown changes
  return (

    <div className="card">

      <h3>Create Sales Order</h3>

      <select 
      value={product}
      onChange={(e) => setProduct (e.target.value)} >
        <option value="keyboard">Keyboard</option>
        <option value="mouse">Mouse</option>
        <option value="monitor">Monitor</option>
      </select>
      <br /> <br />
      <button onClick={()=>props.placeOrder(product)}>
        Place Order
      </button>
    </div>
  );
}

export default OrderForm;