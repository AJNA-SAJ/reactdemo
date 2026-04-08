import React from "react";

class InventoryTable extends React.Component {
  constructor(props) {
    super(props);
    //initialise component state using props;demonstrate component api
    this.state={items:props.inventory};
  }
  render() {
    const items = this.state.items;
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