import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const RegisterForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = Cookies.get("jwt_token");
    if (token) {
      navigate("/home");
    }
  }, [navigate]);

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    if (username === "kaisar" && password === "kaisar1234") {
      const dummyToken = "kaizen_jwt_token_123456";
      Cookies.set("jwt_token", dummyToken, { expires: 30 });
      navigate("/home");
    } else {
      setError("Invalid credentials. Registration failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-[#050505] to-[#050505] z-0"></div>
      <div className="bg-[#0a0a0a] border border-gray-800 shadow-[0_0_40px_rgba(59,130,246,0.15)] rounded-2xl p-10 w-full max-w-md z-10 relative backdrop-blur-xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-widest text-white uppercase" style={{ textShadow: "0 0 15px rgba(255, 255, 255, 0.4)" }}>
            KAIZEN
          </h2>
          <p className="text-gray-400 mt-2 tracking-widest text-xs uppercase">Initiate Protocol</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-sm p-3 rounded-lg mb-6 text-center shadow-[0_0_10px_rgba(239,68,68,0.2)]">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <label className="block mb-2 text-xs font-semibold tracking-wider text-gray-400 uppercase">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 bg-[#111] border border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-600 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 text-xs font-semibold tracking-wider text-gray-400 uppercase">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 bg-[#111] border border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-600 transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600/90 text-white py-3.5 rounded-xl font-bold tracking-widest uppercase hover:bg-blue-500 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
          >
            Register
          </button>
        </form>

      </div>
    </div>
  );
};

export default RegisterForm;
