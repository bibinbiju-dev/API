import { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import api from "../services/api";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [togglePassword, setTogglePassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await api.post("/register", {
        username,
        email,
        password,
      });

      setMessage(response.data.message);

      setUsername("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log("Registration error:", error);

      setMessage(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-[url('/landing.jpg')] bg-cover bg-center text-white">
      <div className="p-10">
        <h1 className="text-center font-bold text-3xl">USER MANAGEMENT</h1>

        <div
          style={{ width: "400px" }}
          className="bg-black text-white p-5 flex justify-center items-center flex-col my-5 rounded-lg"
        >
          <div
            style={{ width: "80px", height: "80px" }}
            className="border rounded mb-5 flex justify-center items-center"
          >
            <FaUser className="text-3xl" />
          </div>

          <h1 className="text-2xl">Register</h1>

          <form className="my-5 w-full" onSubmit={handleRegister}>
            {/* Username */}
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              className="bg-white p-2 w-full rounded mt-5 mb-3 text-black"
              placeholder="Username"
              required
            />

            {/* Email */}
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="bg-white p-2 w-full rounded mb-3 text-black"
              placeholder="E-mail"
              required
            />

            {/* Password */}
            <div className="flex items-center">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white p-2 w-full rounded mb-3 text-black"
                type={togglePassword ? "text" : "password"}
                placeholder="Password"
                required
              />

              {togglePassword ? (
                <FaEyeSlash
                  onClick={() => setTogglePassword(false)}
                  className="text-gray-500 cursor-pointer"
                  style={{
                    marginTop: "-12px",
                    marginLeft: "-30px",
                  }}
                />
              ) : (
                <FaEye
                  onClick={() => setTogglePassword(true)}
                  className="text-gray-500 cursor-pointer"
                  style={{
                    marginTop: "-12px",
                    marginLeft: "-30px",
                  }}
                />
              )}
            </div>

            <div className="flex justify-between mb-5">
              <p className="text-xs text-orange-300">
                Never share your password with others.
              </p>
            </div>

            {/* Register button */}
            <div className="text-center">
              <button
                className="cursor-pointer bg-green-700 p-2 w-full rounded hover:bg-green-600"
                type="submit"
              >
                Register
              </button>
            </div>

            {/* Response message */}
            {message && (
              <p className="text-center text-sm mt-4 text-yellow-400">
                {message}
              </p>
            )}

            {/* Login link */}
            <div className="my-5 text-center">
              <p className="text-blue-400">
                Existing user?{" "}
                <Link to="/login" className="underline ml-3">
                  Login
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
