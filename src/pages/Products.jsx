import { useEffect, useState } from "react";
import "./users.css";
import PageTitle from "../components/PageTitle";

function Products() {

  const [ products, setProducts ] = useState([]);
  const [ isLoading, setIsLoading ] = useState(true);
  const [ error, setError ] = useState("");

  useEffect(() => {

    fetch('https://fooapi.com/api/products')

      .then(res => {
        if (!res.ok) throw new Error("Failed To Load Products");
        return res.json();
      })

      .then(data => setProducts(data.data))
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false))

  }, []);

  return (
    <>
      <div id="users-heading">
        <PageTitle title="Products" description="Products Page" />
      </div>

      {isLoading && <p>Products Is Loading ...</p>}

      {error && <p>Error: {error}</p>}

      {!isLoading && !error && products.length === 0 && <p>No Products To Show</p>}

      <div className="users-grid">
        {products.map((product) => (
          <article className="user-card" key={product.id}>
            <div className="user-card-header">
              <h2 className="user-card-name">
                {product.brand}
              </h2>
            </div>
            <dl className="user-card-details">
              <div className="user-card-detail">
                <dt>Price</dt>
                <dd>{product.price}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Rating</dt>
                <dd>{product.rating}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Stock</dt>
                <dd>{product.stock}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}

export default Products;
