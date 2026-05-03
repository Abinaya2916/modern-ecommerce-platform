import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Products({ cart, setCart }) {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const products = Array.from({ length: 70 }, (_, index) => ({
    id: index + 1,
    name: `Product ${index + 1}`,
    price: `₹${(index + 1) * 500}`,
    image: `https://picsum.photos/300/300?random=${index + 1}`,
  }));

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {

    setCart([...cart, product]);

    navigate("/cart");
  };

  return (

    <div>

      <h1 className="products-title">

        Our Products

      </h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="products">

        {filteredProducts.map((product) => (

          <div className="card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <div className="card-content">

              <h2>{product.name}</h2>

              <p className="price">{product.price}</p>

              <button onClick={() => addToCart(product)}>

                Add To Cart

              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Products;