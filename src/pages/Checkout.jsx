import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { trackEvent } from "../analytics/tracker";

function Checkout() {
    const navigate = useNavigate();
    const { cartItems, cartTotal, clearCart } = useCart();
    useEffect(() => {
        if (cartItems.length > 0) {
            trackEvent("checkout_started", {
                cart_value: cartTotal,
                cart_items: cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                ),
            });
        }
    }, []);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        address: "",
        city: "",
        postcode: "",
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (cartItems.length === 0) {
            return;
        }
        trackEvent("purchase_completed", {
            order_value: cartTotal,
            total_items: cartItems.reduce(
                (total, item) => total + item.quantity,
                0
            ),
        });

        clearCart();
        navigate("/confirmation");
    }

    if (cartItems.length === 0) {
        return (
            <main>
                <h1>Checkout</h1>
                <p>Your cart is empty.</p>
            </main>
        );
    }

    return (
        <main>
            <h1>Checkout</h1>

            <p>
                Order Total: £{cartTotal.toFixed(2)}
            </p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="fullName">
                        Full Name
                    </label>

                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">
                        Email
                    </label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="address">
                        Address
                    </label>

                    <input
                        id="address"
                        name="address"
                        type="text"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="city">
                        City
                    </label>

                    <input
                        id="city"
                        name="city"
                        type="text"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="postcode">
                        Postcode
                    </label>

                    <input
                        id="postcode"
                        name="postcode"
                        type="text"
                        value={formData.postcode}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit">
                    Complete Purchase
                </button>
            </form>
        </main>
    );
}

export default Checkout;