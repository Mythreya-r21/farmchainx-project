import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="container">
      <h1>🌱 Welcome to FarmchainX</h1>
      <p>Connecting Farmers, Distributors, Retailers, and Consumers</p>
      <Link to="/login">
        <button>Login</button>
      </Link>
    </div>
  );
}

