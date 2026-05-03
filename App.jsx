import {
BrowserRouter,
Routes,
Route,
Link,
useNavigate
} from "react-router-dom";

import { useState } from "react";

import "./index.css";

function Navbar({ cart }) {

return (

<nav className="navbar">

<h1 className="logo">E-Commerce</h1>

<div className="nav-links">

<Link to="/">Home</Link>

<Link to="/products">Products</Link>

<Link to="/cart">
Cart ({cart.length})
</Link>

<Link to="/login">Login</Link>

<Link to="/register">Register</Link>

</div>

</nav>

);

}

function Home() {

const navigate = useNavigate();

return (

<div className="hero">

<div className="hero-content">

<h1>Welcome To E-Commerce Website</h1>

<p>
Discover amazing products with best prices and offers.
</p>

<button onClick={() => navigate("/products")}>

Shop Now

</button>

</div>

</div>

);

}

function Products({ cart, setCart }) {

const navigate = useNavigate();

const products = [

{
id:1,
name:"Laptop",
price:"₹50000",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},

{
id:2,
name:"Headphones",
price:"₹2000",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},

{
id:3,
name:"Smart Phone",
price:"₹25000",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
},

{
id:4,
name:"Smart Watch",
price:"₹5000",
image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
},

{
id:5,
name:"Gaming Mouse",
price:"₹1500",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
},

{
id:6,
name:"Keyboard",
price:"₹3000",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"
},

{
id:7,
name:"Camera",
price:"₹45000",
image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
},

{
id:8,
name:"Speaker",
price:"₹4000",
image:"https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500"
}

];

const addToCart = (product) => {

setCart([...cart, product]);

navigate("/cart");

};

return (

<div>

<h1 className="products-title">

Our Products

</h1>

<div className="products">

{products.map((product) => (

<div className="card" key={product.id}>

<img src={product.image} alt="" />

<div className="card-content">

<h2>{product.name}</h2>

<p className="price">

{product.price}

</p>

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

function Cart({ cart }) {

const total = cart.reduce(
(sum,item)=>
sum + Number(item.price.replace("₹","")),
0
);

return (

<div className="cart-page">

<h1>Your Shopping Cart</h1>

{

cart.length===0 ? (

<h2>Cart Is Empty</h2>

) : (

<>

<div className="cart-container">

{cart.map((item)=>(

<div className="cart-card" key={item.id}>

<img src={item.image} alt="" />

<div>

<h2>{item.name}</h2>

<p>{item.price}</p>

<button className="buy-btn">

Buy Now

</button>

</div>

</div>

))}

</div>

<div className="payment-section">

<h2>

Total Amount: ₹{total}

</h2>

<button className="pay-btn">

Proceed To Payment

</button>

</div>

</>

)

}

</div>

);

}

function Login() {

return (

<div className="form-container">

<form>

<h2>Login</h2>

<input
type="email"
placeholder="Enter Email"
/>

<input
type="password"
placeholder="Enter Password"
/>

<button>

Login

</button>

</form>

</div>

);

}

function Register() {

return (

<div className="form-container">

<form>

<h2>Register</h2>

<input
type="text"
placeholder="Enter Name"
/>

<input
type="email"
placeholder="Enter Email"
/>

<input
type="password"
placeholder="Enter Password"
/>

<button>

Register

</button>

</form>

</div>

);

}

function App() {

const [cart, setCart] = useState([]);

return (

<BrowserRouter>

<Navbar cart={cart} />

<Routes>

<Route path="/" element={<Home />} />

<Route
path="/products"
element={
<Products
cart={cart}
setCart={setCart}
/>
}
/>

<Route
path="/cart"
element={<Cart cart={cart} />}
/>

<Route
path="/login"
element={<Login />}
/>

<Route
path="/register"
element={<Register />}
/>

</Routes>

</BrowserRouter>

);

}

export default App;