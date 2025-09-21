import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api.js";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ username, password });
      if (res.data.status) {
        localStorage.setItem("access_token", res.data.access_token);
        navigate("/dashboard");
      } else {
        alert("Login failed");
      }
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen p-6 bg-gradient-to-b from-gray-50 to-purple-100">
      <form className="bg-white/90 px-7 py-9 rounded-lg w-96 shadow-xl" onSubmit={handleLogin}>
        <h2 className="text-4xl mb-9 text-center font-semibold">Login</h2>
        <input
          type="text"
          placeholder="Email / Phone Number"
          className="border p-2 w-full mb-3 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-purple-900 text-white w-full p-2 rounded hover:bg-purple-800 transition duration-500 cursor-pointer">
          Login
        </button>

        {/* Register Link */}
        <p className="mt-4 text-sm text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-purple-800 underline">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}
