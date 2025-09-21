import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { punch, checkPunchStatus } from "../api.js";

export default function Dashboard() {
  const token = localStorage.getItem("access_token");
  const navigate = useNavigate();
  const [status, setStatus] = useState({
    punched_in: false,
    punched_out: false,
    in_time: null,
    out_time: null,
    worked_hours: null,
  });

  const loadStatus = async () => {
    try {
      const res = await checkPunchStatus(token);
      setStatus(res.data);
    } catch {
      alert("Session expired. Please login again.");
      handleLogout();
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);



  const handlePunch = async (type) => {
    await punch(token, { latitude: "0", longitude: "0", type });
    loadStatus();
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-gray-50 to-purple-100 p-6">
      <div className="bg-white/90 p-8 rounded-xl shadow-xl w-[600px] aspect-auto">
        <h1 className="text-[3rem] mb-10 text-center font-bold ">Dashboard</h1>

        <p className="mb-4 text-2xl">Punch In: {status.in_time || "-"}</p>
        <p className="mb-4 text-2xl">Punch Out: {status.out_time || "-"}</p>
        <p className="mb-10 text-2xl">
          Worked Hours: {status.worked_hours || "-"}
        </p>

        <div className="flex gap-4 mb-5 text-center">
          <button
            disabled={status.punched_in}
            onClick={() => handlePunch("punch-in")}
            className={`px-4 py-3 w-full rounded transition duration-500 cursor-pointer text-white ${
              status.punched_in
                ? "bg-gray-400"
                : "bg-purple-800 hover:bg-purple-900"
            }`}
          >
            Punch In
          </button>
          <button
            disabled={!status.punched_in || status.punched_out}
            onClick={() => handlePunch("punch-out")}
            className={`px-4 py-3 w-full rounded transition duration-500 cursor-pointer text-white ${
              !status.punched_in || status.punched_out
                ? "bg-gray-400"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            Punch Out
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 transition duration-500 hover:bg-red-600 text-white px-4 py-3 rounded w-full cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
