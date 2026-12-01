import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();

    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-2xl shadow">
      <h1 className="text-3xl font-bold text-center">Create Account</h1>

      {error && <p className="text-red-600 mt-4">{error}</p>}

      <form onSubmit={submit} className="space-y-4 mt-7">
        <input
          className="w-full border rounded-xl p-3"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          placeholder="Password (minimum 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />

        <button className="w-full bg-orange-600 text-white p-3 rounded-xl font-bold">
          Create Account
        </button>
      </form>

      <p className="text-center mt-5 text-sm">
        Already registered? <Link to="/login" className="text-orange-600 font-bold">Login</Link>
      </p>
    </div>
  );
}
