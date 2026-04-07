import React, { useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Sales from "./pages/Sales";
import Inventory from "./pages/Inventory";
import Finance from "./pages/Finance";
import About from "./pages/About";

import "./styles/styles.css";

function App() {

  // Shared state for ERP simulation
  const [orders, setOrders] = useState(0);
  const [revenue, setRevenue] = useState(0);

  const [inventory, setInventory] = useState({
    keyboard: 10,
    mouse: 8,
    monitor: 5
  });
  //product prices
  const prices={
    keyboard: 100,
    mouse: 50,
    monitor: 300
  };

  // Function to simulate sales order
  const placeOrder = (product) => {
    setInventory((prevInventory)=>{
    //check if prodcut is out of stock
    if(prevInventory[product]<=0){
      alert(product + " is out of stock!");
      return prevInventory;
    }
    const updatedInventory={
      ...prevInventory,
      [product]:prevInventory[product]-1
      };
      return updatedInventory;
    });
    //increase total orders
    setOrders((prevOrders)=>prevOrders + 1);
    //increase revenue based on the product price
    setRevenue((prevRevenue)=> prevRevenue + prices[product]);
  };

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/sales"
          element={
            <Sales
              orders={orders}
              placeOrder={placeOrder}
            />
          }
        />

        <Route
          path="/inventory"
          element={<Inventory inventory={inventory} />}
        />

        <Route
          path="/finance"
          element={<Finance revenue={revenue} />}
        />

        <Route path="/about" element={<About />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;