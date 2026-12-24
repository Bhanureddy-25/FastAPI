import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cartSlice";

function formatPrice(paise) {
  return `₹${(paise / 100).toFixed(2)}`;
}

export default function Cart() {
  const items = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalPaise = items.reduce(
    (total, item) => total + item.unitPricePaise * item.quantity,
    0
  );

  return (
    <section>
      <h1>Your Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <article key={item.id}>
              <h2>{item.name}</h2>
              <p>Unit price: {formatPrice(item.unitPricePaise)}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Subtotal: {formatPrice(item.unitPricePaise * item.quantity)}</p>

              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                disabled={item.quantity === 1}
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                −
              </button>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.name}`}
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>
              <button
                type="button"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </article>
          ))}

          <h2>Total: {formatPrice(totalPaise)}</h2>
        </>
      )}

      <Link to="/products">Continue shopping</Link>
    </section>
  );
}