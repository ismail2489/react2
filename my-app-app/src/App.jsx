import React from "react";
import "./App.css";
import Name from "./components/Name/Name";
import Price from "./components/Price/Price";
import Description from "./components/Description/Description";
import Image from "./components/Image/Image";
import products from "./components/Product.jsx" ;

function App() {
  const firstName = "Ismail";

  return (
    <div className="app-container">
      <div className="cards-container">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <Image image={item.image} name={item.name} />
            <Name name={item.name} />
            <Price price={item.price} />
            <Description description={item.description} />
          </div>
        ))}
      </div>

      <div className="greeting">
        <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>
      </div>
    </div>
  );
}

export default App;


