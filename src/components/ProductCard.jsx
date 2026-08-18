import { Link } from 'react-router-dom'

const ProductCard = ( { products } ) => {

  return (
    products.map((product) => (
            <div className="home-product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3 className="home-product-title">{product.name}</h3>
              <p className="home-product-description">{product.description}</p>
              <p className="home-product-price">${product.price.toFixed(2)}</p>
            </div>
          )) 
  )
}

export default ProductCard