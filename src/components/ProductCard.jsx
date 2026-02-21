import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      {/* Use the desktop/mobile/tablet path here */}
      <img src={product.image.desktop} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;