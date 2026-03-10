import { useState } from "react";
import { productCategories, productList, priceRanges } from "./data";
import Product from "./Product";

export default function Products() {
const [selectedProducts, setSelectedProducts] = useState(productList);
const [categoryProducts, setCategoryProducts] = useState(productList);

const catChangeHandler = (evt) => {
  if(evt.target.value === "NONE" ) {
    setCategoryProducts(productList);
    setSelectedProducts(productList);
    return;
  }
  const newProducts = productList.filter((prd) => {
    return prd.CategoryId === evt.target.value
  })
    setCategoryProducts(newProducts)
    setSelectedProducts(newProducts)
    document.getElementById("price-select").value = "NONE";
}

const priceChangeHandler = (evt) => {
  if(evt.target.value === "NONE") {
    setSelectedProducts(categoryProducts);
    return;

  }
  const range = priceRanges[parseInt(evt.target.value)]
  const newProducts = categoryProducts.filter((prd) => {
    return prd.price >= range.min && prd.price <= range.max
  })
  setSelectedProducts(newProducts)
}
 
  return (
    
    <div className="page">
      <h2 className="section-title">My Smart Basket</h2>
      <select onChange={catChangeHandler}>

        <option value="NONE">Select Category</option>
        {productCategories.map((cat) => <option value={cat.id}>{cat.name}</option>)}
  </select>

 <select onChange={priceChangeHandler} id="price-select">
  <option value="NONE">select price</option>
  {priceRanges.map((range, index) => <option value={index}>{range.label}</option>)}
</select>

      
      <div className="cards-container">
        {selectedProducts.map((product) => (
          <Product product={product} />


        ))}
      </div>
    </div>
  );
}
