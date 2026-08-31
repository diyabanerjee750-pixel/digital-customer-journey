import { Link } from "react-router-dom";

function Confirmation() {
  return (
    <main>
      <h1>Order Confirmed</h1>

      <p>
        Thank you. Your simulated purchase has been completed successfully.
      </p>

      <Link to="/products">
        Continue Shopping
      </Link>
    </main>
  );
}

export default Confirmation;