import React from "react";
import "./Image.css";

export default function Image({ image, name }) {
  return <img className="product-image" src={image} alt={name} />;
}
