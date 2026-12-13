import React, { useState } from 'react';
import ProductList from './components/ProductList';
import initialProducts from '../db.json';


const App = () => {

  //Sets the useState by setting initialProducts to products variable and creates setProducts function
  const [products, setProducts] = useState(initialProducts.products);

  //Sets the useState by setting showInStockOnly as false and creating fucntion setShowInStockOnly
  const [showInStockOnly, setShowInStockOnly] = useState(false);

  //Creates variable visible products.  If showInStock is True, filter inStock items and set it to
  //visibleProducts, else set all items to visibleProducts
  const visibleProducts = showInStockOnly 
    ? products.filter((p) => p.inStock)
    : products


  //This function takes the id of the object to be removed from the button click in ProductCard
  function onRemove(id) {
    setProducts((prevProducts) => prevProducts.filter((p) => p.id !== id));
  }

  return (
    <div>
      <h1>Product Dashboard</h1>

      {/* Creates ProductList component and sends it props of valid products and onRemove function */}
      <ProductList products={visibleProducts} onRemove={onRemove} />

      {/* Creates button that when clicked, calls useState function setShowInStock and changes text dynamically */}
      <button type="button" onClick={() => setShowInStockOnly((prev) => !prev)}>
        {showInStockOnly ? 'Show All Products' : 'Show In Stock Only'}
      </button>
    </div>
  );
};

export default App;
