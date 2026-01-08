import { useState } from "react";
import Temp from "./Temp";

export default function Home() {
  const homecontents =
    "This is a customized e-commerce platform offering a seamless shopping experience with secure login, personalized recommendations, and exclusive offers.";

  const [isVisible, setVisible] = useState(false);

  return (
    <div className="w-full bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-gray-100 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515165562835-c4c8e0b7f2b4?auto=format&fit=crop&w=1920&q=80"
          alt="Hero Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 drop-shadow-md">
            Experience Shopping Like Never Before
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Find everything you love — from electronics to fashion — all in one
            place with fast delivery and unbeatable prices.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setVisible(!isVisible)}
              className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold text-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              {isVisible ? "Hide Details" : "Explore Now"}
            </button>
            <button className="px-8 py-3 border-2 border-indigo-600 text-indigo-600 rounded-full font-semibold text-lg hover:bg-indigo-600 hover:text-white transition-all duration-300">
              Start Shopping
            </button>
          </div>
        </div>
      </section>

      {/* Category Slider */}
      <section className="max-w-7xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Shop by Category
        </h2>
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
          {[
            { name: "Electronics", img: "https://img.icons8.com/color/96/laptop.png" },
            { name: "Fashion", img: "https://img.icons8.com/color/96/clothes.png" },
            { name: "Home", img: "https://img.icons8.com/color/96/home.png" },
            { name: "Beauty", img: "https://img.icons8.com/color/96/lipstick.png" },
            { name: "Sports", img: "https://img.icons8.com/color/96/football.png" },
            { name: "Toys", img: "https://img.icons8.com/color/96/teddy-bear.png" },
          ].map((cat, i) => (
            <div
              key={i}
              className="min-w-[140px] bg-white rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center"
            >
              <img src={cat.img} alt={cat.name} className="w-16 h-16 mb-3" />
              <p className="font-medium text-gray-700">{cat.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product Showcase */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">
            Trending Products
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl shadow hover:shadow-2xl transition duration-300 overflow-hidden group"
              >
                <img
                  src={`https://source.unsplash.com/random/400x400?product,${i}`}
                  alt="Product"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 text-lg">
                    Product {i + 1}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3">Top-rated item</p>
                  <div className="flex justify-between items-center">
                    <span className="text-indigo-600 font-bold text-lg">
                      ₹{(Math.random() * 5000 + 500).toFixed(0)}
                    </span>
                    <button className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Info Section */}
      {isVisible && (
        <div className="bg-indigo-50 py-12 px-6 text-center">
          <Temp homecontent={homecontents} />
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-10">
        <p className="text-sm">
          © {new Date().getFullYear()} <span className="text-indigo-400 font-semibold">ShopGalaxy</span>. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
