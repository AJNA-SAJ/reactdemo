import React from "react";

import InventoryTable from "../components/InventoryTable";

function Inventory(props) {

  return (

    <div className="page">

      <h2>Inventory Module</h2>
    {/* passing inventory data as props*/}
      <InventoryTable inventory={props.inventory}/>

    </div>

  );
}

export default Inventory;