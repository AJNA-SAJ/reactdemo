import React from "react";

class InventoryTable extends React.Component {

  constructor(props) {
    super(props);
  }

  render() {

    const items = this.props.inventory;

    return (

      <div className="card">

        <h3>Inventory Stock</h3>

        <ul>

          <li>Keyboard: {items.keyboard}</li>
          <li>Mouse: {items.mouse}</li>
          <li>Monitor: {items.monitor}</li>

        </ul>

      </div>

    );
  }
}

export default InventoryTable;