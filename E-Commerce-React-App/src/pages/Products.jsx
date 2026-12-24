import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Products({user}) {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [budget, setBudget] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        const { data } = await api.get("/products");
        setProducts(data);
      } catch (error) {
        console.error("Could not load products:", error);
      }
    }

    getProducts();
  }, []);

  async function deleteProduct(id) {
    await api.delete(`/products/${id}`);

    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id)
    );
  }

  const categoryOptions = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ].sort();

  const filteredProducts = products.filter((product) => {
    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch = category === "All" || product.category === category;
    const budgetMatch = budget === "All" || product.budget === budget;

    return searchMatch && categoryMatch && budgetMatch;
  });

  const finalProducts = [...filteredProducts];

  if (sort === "high") {
    finalProducts.sort((a, b) => b.rating - a.rating);
  } else if (sort === "low") {
    finalProducts.sort((a, b) => a.rating - b.rating);
  }

  return (
    <>
      <div className="products-header">
  <h1>Popular Products</h1>
</div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Product"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          aria-label="Filter by category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All</option>
          {categoryOptions.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by budget"
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
        >
          <option value="All">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select
          aria-label="Sort by rating"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="">Sort Rating</option>
          <option value="high">High To Low</option>
          <option value="low">Low To High</option>
        </select>
      </div>

      <div className="products">
        {finalProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            user={user}
          />
        ))}
      </div>
    </>
  );
}

export default Products;