import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules"; 
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "../css/products.css";
import laptop1 from "../assets/img/laptop1.jpg";
import laptop2 from "../assets/img/laptop2.jpg";
import laptop3 from "../assets/img/laptop3.jpg";
import { useState } from "react";
import product from "../db/productsList";

const Products = ({ addToCart,cartItems}) => {
  const [cartLabel, setCartLabel] = useState(cartItems.some((item) => item.id === 1));
  
  const handleAddToCart = () => {
    const product = {
      id: 1,
      name: "HP ProBook 440 G11 Notebook – AI Ready",
      price: 1199.00,
      quantity: 1
    };
  
    addToCart(product);
    setCartLabel(true);
    
  };

  

  return (
    <div className="product-page">
      <div className="product-slider">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
        >
          <SwiperSlide>
            <img src={laptop1} alt="HP Laptop 1" className="product-img" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={laptop2} alt="HP Laptop 2" className="product-img" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={laptop3} alt="HP Laptop 3" className="product-img" />
          </SwiperSlide>
        </Swiper>
      </div>

      <div className="product-details">
        <h1 className="product-title">HP ProBook 440 G11 Notebook – AI Ready</h1>
        <p className="product-subtitle">
          14" – Intel Core Ultra 5 – 125U – 16 GB RAM – 256 GB SSD – 
          HP Wolf Pro Security Edition (1 Year)
        </p>
        <div className="product-rating">
          ★★★★☆ <span>(128 reviews)</span>
        </div>
        <p className="product-price">$1,199.00</p>

        <ul className="product-features">
          <li>✅ Powerful Intel Core Ultra 5 processor</li>
          <li>✅ 16 GB DDR5 RAM for smooth multitasking</li>
          <li>✅ 256 GB SSD for fast storage</li>
          <li>✅ AI Ready – Built for modern workloads</li>
          <li>✅ HP Wolf Pro Security Edition included</li>
        </ul>

        <div className="product-actions">
          <button className="btn-primary" onClick={handleAddToCart}>
            {cartLabel ? "Added" : "Add to Cart"}
          </button>
          <button className="btn-secondary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Products;
