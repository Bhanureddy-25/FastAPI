import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addWishlist } from "../features/wishlistSlice";
function ProductCard({ product,user}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  function handleWishlist() {
    if (!user) {
      navigate("/login", {
        state: { returnTo: pathname + search },
      });
      return;
    }
    dispatch(addWishlist(product));
  }
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>{product.brand}</p>
      <p>₹ {product.price}</p>

      <div className="card-actions">
        <Link className="view-btn" to={`/products/${product.id}`}>
          View
        </Link>
      </div>

      <button
        type="button"
        className="wishlist-btn"
        onClick={handleWishlist}
      >
        ❤ Add To Wishlist
      </button>
    </div>
  );
}

export default ProductCard;