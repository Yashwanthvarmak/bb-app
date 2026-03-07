import "./CategoryTwo.css";
import products from "./data.js";

function ProductCard({ product }) {
  return (
    <div className="card">

      
      <div className="card-image-box">
        <img src={product.image} alt={product.name} />
        <span className="discount-badge">{product.discount}</span>
        <span className="delivery-time"> {product.deliveryTime}</span>
      </div>

      
      <p className="brand">{product.brand}</p>

      
      <p className="product-name">{product.name}</p>

      <div className="quantity-box">{product.quantity}</div>

      <div className="price-row">
        <span className="price">₹{product.price}</span>
        <span className="original-price">₹{product.originalPrice}</span>
      </div>

      <button className="add-button">ADD</button>

    </div>
  );
}

function CategoryTwo() {
  return (
    <div className="page">
      <h2 className="section-title">My Smart Basket</h2>
      <div className="cards-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CategoryTwo;