function Cart({ cart, setCart }) {

  const removeItem = (id) => {

    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);
  };

  return (

    <div className="cart-page">

      <h1>Your Cart</h1>

      {

        cart.length === 0 ? (

          <p>Cart is Empty</p>

        ) : (

          <div className="cart-container">

            {cart.map((item) => (

              <div className="cart-card" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div>

                  <h2>{item.name}</h2>

                  <p>{item.price}</p>

                </div>

                <button onClick={() => removeItem(item.id)}>

                  Remove

                </button>

              </div>

            ))}

          </div>

        )

      }

    </div>

  );
}

export default Cart;