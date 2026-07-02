import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";
import hero4 from "../assets/hero4.jpg";

import offer from "../assets/offer.jpg";
import Footer from "../components/Footer";

const heroImages = [hero1, hero2, hero3,hero4];

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const fetchCategories = async () => {
  try {
    const res = await api.get("/product/categories");
    setCategories(res.data.categories);
  } catch (error) {
    console.log(error);
  }
};

const fetchFeaturedProducts = async () => {
  try {
    const res = await api.get("/product/random");
    setFeaturedProducts(res.data.products);
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
  fetchCategories();
  fetchFeaturedProducts();
}, []);

  return (
    <div>

      {/* Hero Section */}
      <section className="relative h-[80vh] overflow-hidden">

        {heroImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt="Hero"
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-8">

            <h1 className="text-6xl font-bold text-white">
              Discover Your Style
            </h1>

            <p className="text-white mt-4 text-lg max-w-lg">
              Upgrade your wardrobe with premium fashion
              for every occasion.
            </p>

            <Link
              to="/products"
              className="inline-block mt-8 bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200"
            >
              Shop Now
            </Link>

          </div>
        </div>

      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto py-16 px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Shop By Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

         {categories.map((category) => (
  <Link
    key={category}
    to={`/products?category=${category}`}
    className="bg-gray-100 rounded-xl h-40 flex items-center justify-center text-2xl font-semibold hover:bg-black hover:text-white transition capitalize"
  >
    {category}
  </Link>
))}

        </div>

      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto py-12 px-6">

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
            Featured Products
          </h2>

          <Link
            to="/products"
            className="text-black font-semibold"
          >
            View All →
          </Link>
        </div>

        {/* Temporary Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

         {featuredProducts.map((product) => (
  <div
    key={product._id}
    className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition"
  >
    <img
      src={product.image}
      alt={product.title}
      className="h-72 w-full object-cover"
    />

    <div className="p-4">

      <h3 className="font-semibold text-lg line-clamp-1">
        {product.title}
      </h3>

      <p className="text-gray-500 capitalize">
        {product.category}
      </p>

      <div className="flex justify-between items-center mt-4">

        <span className="font-bold text-xl">
          ₹{product.price}
        </span>

        <Link
          to={`/product/${product._id}`}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          View
        </Link>

      </div>

    </div>
  </div>
))}

        </div>

      </section>

      {/* Offer Section */}

          <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 bg-gray-100 rounded-3xl overflow-hidden shadow-lg">

        {/* Left Content */}
        <div className="flex flex-col justify-center p-10">
          <p className="text-red-600 font-semibold uppercase tracking-wider">
            Limited Time Offer
          </p>

          <h2 className="text-4xl font-bold mt-3 leading-tight">
            Summer Sale <br />
            Up to <span className="text-red-600">50% OFF</span>
          </h2>

          <p className="text-gray-600 mt-5">
            Refresh your wardrobe with our latest collection.
            Discover premium fashion for men, women, and kids at
            unbeatable prices.
          </p>

          <Link
            to="/products"
            className="mt-8 w-fit bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Shop Collection
          </Link>
        </div>

        {/* Right Image */}
        <div>
          <img
            src={offer}
            alt="Summer Sale"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
    
    <Footer/>

    </div>
  );
}

export default Home;