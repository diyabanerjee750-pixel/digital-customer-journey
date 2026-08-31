import { Link, useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";
import { trackEvent } from "../analytics/tracker";

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const product = products.find(
        (item) => item.id === Number(id)
    );
    useEffect(() => {
        if (product) {
            trackEvent("product_view", {
                product_id: product.id,
                product_name: product.name,
                category: product.category,
                price: product.price,
            });
        }
    }, [product]);

    if (!product) {
        return (
            <main>
                <h1>Product Not Found</h1>
                <Link to="/products">Back to Products</Link>
            </main>
        );
    }

    return (
        <main>
            <Link to="/products">← Back to Products</Link>

            <div className="product-details">
                <img
                    src={product.image}
                    alt={product.name}
                />

                <div>
                    <p>{product.category}</p>

                    <h1>{product.name}</h1>

                    <p>£{product.price.toFixed(2)}</p>

                    <p>{product.description}</p>

                    <button
                        type="button"
                        onClick={() => {
                            trackEvent("add_to_cart", {
                                product_id: product.id,
                                product_name: product.name,
                                category: product.category,
                                price: product.price,
                            });

                            addToCart(product);
                            navigate("/cart");
                        }}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </main>
    );
}

export default ProductDetails;