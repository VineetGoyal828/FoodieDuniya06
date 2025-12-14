import React, { useState } from "react";
import {
  FaHeart,
  FaStar,
  FaShareAlt,
  FaShoppingCart,
} from "react-icons/fa";
import { useCart } from "../context/CartContext"; 

// Sample images
import burger1 from "../assets/burger1.png";
import burger2 from "../assets/burger2.png";
import pizza1 from "../assets/pizza1.png";
import pizza2 from "../assets/pizza2.png";
import panipuri1 from "../assets/panipuri1.png";
import panipuri2 from "../assets/panipuri2.png";
import dosa1 from "../assets/dosa1.png";
import dosa2 from "../assets/dosa2.png";
import idli1 from "../assets/idli1.png";
import idli2 from "../assets/idli2.png";
import paratha1 from "../assets/paratha1.png";
import paratha2 from "../assets/paratha2.png";
import thali1 from "../assets/thali1.png";
import thali2 from "../assets/thali2.png";
import paneerNaan from "../assets/paneerNaan.png";
import curryNaan from "../assets/curryNaan.png"; 

const menuItems = [
  { name: "Dosa", price: 50, icon: "🥞", category: "Breakfast", image1: dosa1, image2: dosa2 },
  { name: "Idli", price: 30, icon: "🍥", category: "Breakfast", image1: idli1, image2: idli2 },
  { name: "Paratha", price: 40, icon: "🥙", category: "Breakfast", image1: paratha1, image2: paratha2 },
  { name: "Indian Thali", price: 120, icon: "🍛", category: "Lunch", image1: thali1, image2: thali2 },
  { name: "Burger", price: 25, icon: "🍔", category: "Snacks", image1: burger1, image2: burger2 },
  { name: "Pizza", price: 110, icon: "🍕", category: "Snacks", image1: pizza1, image2: pizza2 },
  { name: "Pani Puri", price: 20, icon: "🟠", category: "Snacks", image1: panipuri1, image2: panipuri2 },
  { name: "Delicious Dinner", price: 90, icon: "🥗", category: "Dinner", image1: paneerNaan, image2: curryNaan},
];

const categories = ["All", "Breakfast", "Lunch", "Snacks", "Dinner"];

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();

  const filteredItems =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <div id="menu" className="bg-gradient-to-br from-orange-50 to-yellow-100 py-12 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Heading and Tabs */}
        <div className="text-center mb-6">
          <h2 className="text-4xl font-pacifico text-amber-600">Our Menu</h2>
          <p className="text-sm text-amber-700 italic">Deliciously Categorized</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-semibold transition shadow-md
              ${selectedCategory === cat ? "bg-amber-600 text-white" : "bg-white text-amber-600 border border-amber-300"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-y-auto max-h-[80vh] px-1">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden border border-orange-200 p-4 flex flex-col items-center text-center hover:shadow-xl transition-all"
            >
              <img src={item.image1} alt={item.name} className="h-32 object-contain mb-2" />
              <img src={item.image2} alt={item.name} className="h-32 object-contain mb-2" />
              <h3 className="text-xl font-bold text-gray-800 mb-1">{item.name}</h3>
              <p className="text-amber-600 font-semibold">₹{item.price}</p>
              <div className="flex gap-3 mt-2">
                <FaHeart className="text-red-500 text-lg cursor-pointer" />
                <FaStar className="text-yellow-500 text-lg cursor-pointer" />
                <FaShareAlt className="text-blue-500 text-lg cursor-pointer" />
              </div>
              <button //onClick={() => alert("Added to cart")} 
                onClick={() => addToCart(item)} 
                className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded-full text-sm"
              >
                Add to Cart <FaShoppingCart className="inline ml-1" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
