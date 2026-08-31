import { Link } from "react-router-dom";
import products from "../data/products";
import { useEffect } from "react";
import { trackEvent } from "../analytics/tracker";

function Products() {
    useEffect(() => {
        trackEvent("product_list_view");
    }, []);
    return (
        <main>
            <h1>Shop Products</h1>
            <p>Browse our latest products.</p>

            <div className="product-grid">
                {products.map((product, index) => (
                    <article className="product-card" key={product.id}>
                        <img
                            src={product.image}
                            alt={product.name}
                            width="600"
                            height="400"
                            loading={index === 0 ? "eager" : "lazy"}
                            fetchPriority={index === 0 ? "high" : "auto"}
                        />

                        <p>{product.category}</p>
                        <h2>{product.name}</h2>
                        <p>£{product.price.toFixed(2)}</p>

                        <Link to={`/products/${product.id}`}>
                            View Product
                        </Link>
                    </article>
                ))}
            </div>
        </main>
    );
}

export default Products;