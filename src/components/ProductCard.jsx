import React from 'react';

//Imports styles from ProductCard class
import styles from '../styles/ProductCard.module.css';

const ProductCard = ({ product, onRemove }) => {

  // Checks if product is not in stock, change className to outOfStock class using ProductCard CSS class
  return (
    <div      
      className={
        !product.inStock
          ? `${styles.outOfStockClass} outOfStockClass`
          : styles.inStockClass
      }>
      
      {/* Displays name of product */}
      <p>{product.name}</p>

      {/* Displays price of product */}
      <p>{product.price}</p>
      
      {/* Creates button that when clicked, passes product.id to onRemove function in App */}
      <button type="button" onClick={() => onRemove(product.id)}>Remove</button>

    </div>
  );
};

export default ProductCard;
