import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onRemove }) => {

  //If there are no products in the array, show message on screen
  if(products.length === 0){
    return <p>No more products!</p>
  }

  return (
    <div>
        {/* Takes every element of products array and sends it to ProductCard 
        component with key, product object, and onRemove function in App component */}
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onRemove={onRemove}/>
        ))}
    </div>
  );
};

export default ProductList;
