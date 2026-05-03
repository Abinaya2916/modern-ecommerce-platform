import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Navbar({ cart }) {

  return (

    <nav className="navbar">

      <h1 className="logo">E-Commerce</h1>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>

        <Link to="/cart" className="cart-icon">

          <FaShoppingCart />

          <span>{cart.length}</span>

        </Link>

      </div>

    </nav>

  );
}

export default Navbar;