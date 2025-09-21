import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api.js";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser({ name, email, password, contact });
      if (res.data.status) {
        alert("Registration successful! Please login.");
        navigate("/login"); // redirect to login page after register
      } else {
        alert("Registration failed");
      }
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen p-6 bg-gradient-to-b from-gray-50 to-purple-100">
      <form
        className="bg-white/90 px-7 py-9 rounded-lg shadow-lg w-96"
        onSubmit={handleRegister}
      >
        <h2 className="text-4xl mb-9 text-center font-semibold">Register</h2>

        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-3 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="text"
          placeholder="Contact"
          className="border p-2 w-full mb-3 rounded"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        <button className="bg-purple-900 text-white w-full p-2 rounded hover:bg-purple-800 transition duration-500 cursor-pointer">
          Register
        </button>

        {/* Back to login */}
        <p className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-800 underline">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}
