import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";
import { trackEvent } from "../analytics/tracker";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    cartTotal,
  } = useCart();
  useEffect(() => {
    trackEvent("cart_view", {
      cart_value: cartTotal,
      cart_items: cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    });
  }, []);

  if (cartItems.length === 0) {
    return (
      <main>
        <h1>Your Cart</h1>

        <p>Your cart is currently empty.</p>

        <Link to="/products">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>

          <p>
            £{item.price.toFixed(2)}
          </p>

          <p>
            Quantity: {item.quantity}
          </p>

          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <hr />

      <h2>
        Total: £{cartTotal.toFixed(2)}
      </h2>

      <Link to="/checkout">
        Proceed to Checkout
      </Link>
    </main>
  );
}

export default Cart;