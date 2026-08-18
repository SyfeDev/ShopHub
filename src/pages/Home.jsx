import "../styles/Home.css"
import {Link} from "react-router-dom"
import ProductCard from "../components/ProductCard"
import {getProducts}   from  "../data/products"


export default function Home() {
      const products = getProducts()
  return (
    <div className="home">
      <div className="home-hero">
        <h1 className="home-hero-title">Welcome to ShopHub</h1>
        <p className="home-hero-subtitle">The best place to shop online!</p>
      </div>
      <div className="home-container">
        <h2 className="home-content-title">Featured Products</h2>
        <p className="home-content-subtitle">Check out our latest arrivals!</p>
        <div className="home-products-grid">
          <ProductCard products={products} key={products.id} />
        </div>
      </div>
    </div>
  )
}

 