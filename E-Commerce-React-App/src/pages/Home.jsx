import { Link,useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  return (
    <div className="shopease-home">
      {/* Hero Section */}
      <section className="hero">
        <div>
          <span>WELCOME TO SHOPEASE</span>
          <h1>Everything You Love, All in One Place!</h1>
          <p>
            Discover amazing products at the best prices.
            Explore the latest trends in fashion, electronics,
            lifestyle and more.
          </p>
          <button type="button" onClick={() => navigate("/products")}>
          Explore Products
          </button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
          alt="Shopping"
        />
      </section>

      {/* Categories */}
      <section className="home-section">
        <h2>Shop by Categories</h2>
        <p>Explore our popular shopping categories</p>

        <div className="categories">
          <div className="category">
            <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" alt="Electronics" />
            <h3>Electronics</h3>
          </div>

          <div className="category">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400" alt="Fashion" />
            <h3>Fashion</h3>
          </div>

          <div className="category">
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" alt="Mobiles" />
            <h3>Mobiles</h3>
          </div>

          <div className="category">
            <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400" alt="Home" />
            <h3>Home & Kitchen</h3>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-section">
        <h2>Featured Products</h2>
        <p>Discover our handpicked collection</p>

        <div className="products">
         

          <div className="product">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" alt="Watch" />
            <h3>Smart Watch</h3>
            <p>₹2,499</p>
          </div>

          <div className="product">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" alt="Shoes" />
            <h3>Running Shoes</h3>
            <p>₹1,799</p>
          </div>

          <div className="product">
            <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" alt="Bag" />
            <h3>Travel Backpack</h3>
            <p>₹1,299</p>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promotion">
        <h2>MEGA SHOPPING FESTIVAL</h2>
        <h1>Up to 50% OFF</h1>
        <p>Unbelievable deals on your favorite products.</p>
        <button>Exclusive Offers</button>
      </section>

      {/* Why Choose Us */}
      <section className="home-section">
        <h2>Why Choose ShopEase?</h2>

        <div className="features">
          <div>
            <h1>🚚</h1>
            <h3>Free Shipping</h3>
            <p>Enjoy convenient delivery on eligible orders.</p>
          </div>

          <div>
            <h1>🔒</h1>
            <h3>Secure Payments</h3>
            <p>Shop confidently with secure payment options.</p>
          </div>

          <div>
            <h1>↩️</h1>
            <h3>Easy Returns</h3>
            <p>Simple returns for a hassle-free experience.</p>
          </div>

          <div>
            <h1>🎧</h1>
            <h3>Customer Support</h3>
            <p>We are always ready to assist you.</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about">
        <h2>About ShopEase</h2>
        <p>
          ShopEase is your destination for convenient and enjoyable
          online shopping. From the latest electronics to trendy
          fashion and everyday essentials, we bring everything
          together in one place. Our goal is to make shopping
          simple, affordable and enjoyable for everyone.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>ShopEase</h2>
        <p>Your Shopping, Your Style, Your Happiness.</p>
        <p>Home | Products | About | Contact</p>
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
