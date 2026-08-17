import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/AuthContext";

const Login = () => {
  const [submit, setSubmit] = useState(false);
  const [err, setErr] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmit((prev) => !prev);

    const res = await login({ email, password });

    if (res.success) {
      navigate("/user-dashboard");
    } else if (!res.success) {
      setErr((prev) => !prev);
    }

    setSubmit((prev) => !prev);
  };

  return (
    <section className="min-w-full min-h-screen bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <form
        className="max-w-[80%] min-w-[30%] bg-white flex flex-col p-9 rounded-lg gap-5"
        onSubmit={handleSubmit}
      >
        <h2 className="text-center text-3xl font-bold">Login</h2>
        <div className="flex flex-col space-y-2">
          {err && (
            <div className="border border-red-400 bg-red-100 text-red-700 py-3 px-4 rounded-lg  ">
              Login failed
            </div>
          )}
        </div>
        <div className="flex flex-col space-y-2">
          <label htmlFor="email" className="font-medium text-gray-600">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="border border-gray-300 py-2 pl-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col space-y-2 mb-2">
          <label htmlFor="password" className="font-medium text-gray-600">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="border border-gray-300 py-2 pl-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          className={`w-full p-3 rounded-lg text-white text-[18px] font-medium ${submit ? "bg-gray-400 cursor-no-drop" : "bg-blue-600 cursor-pointer"}`}
        >
          {submit ? "Logging in....." : "Login"}
        </button>
        <span className="text-center font-medium text-[17px] text-gray-600">
          Don't have an account?{" "}
          <Link to={"/register"} className="text-blue-600 hover:underline">
            Register here
          </Link>
        </span>
      </form>
    </section>
  );
};

export default Login;
