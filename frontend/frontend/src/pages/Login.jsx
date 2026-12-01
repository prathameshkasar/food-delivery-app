import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-2xl shadow">
      <h1 className="text-3xl font-bold text-center">Welcome Back</h1>
      <p className="text-center text-stone-500 mt-2">
        Login to your FoodExpress account
      </p>

      {error && <p className="text-red-600 mt-4">{error}</p>}

      <form onSubmit={submit} className="space-y-4 mt-7">
        <input
          className="w-full border rounded-xl p-3"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="w-full border rounded-xl p-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-orange-600 text-white p-3 rounded-xl font-bold">
          Login
        </button>
      </form>

      <p className="text-center mt-5 text-sm">
        Don't have an account? <Link to="/register" className="text-orange-600 font-bold">Register</Link>
      </p>
    </div>
  );
}
