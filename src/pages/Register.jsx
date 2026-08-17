import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/AuthContext";

const Register = () => {
  const [isPasswordMatch, setIsPasswordMatch] = useState(true);
  const [submit, setSubmit] = useState(false);
  const [err, setErr] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");

  const navigate = useNavigate();

  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (password !== confirmPassword) {
      setIsPasswordMatch(false);
      return;
    }
    
    setSubmit((prev) => !prev);
    
    const res = await register({ name, email, password, role });

    if (res.success) {
      navigate("/user-dashboard");
    } else if (!res.success) {
      setErr((prev) => !prev);
    }

    setSubmit((prev) => !prev);
  };

  return (
    <section className="min-w-full min-h-screen bg-linear-to-br from-green-500 to-blue-600 flex items-center justify-center">
      <form
        className="max-w-[80%] min-w-[30%] bg-white flex flex-col p-9 rounded-lg gap-5"
        onSubmit={handleSubmit}
      >
        <h2 className="text-center text-3xl font-bold">Register</h2>
        {err && (
          <div className="flex flex-col space-y-2">
            <div className="border border-red-400 bg-red-100 text-red-700 py-3 px-4 rounded-lg  ">
              Registration failed
            </div>
          </div>
        )}
        {!isPasswordMatch && (
          <div className="flex flex-col space-y-2">
            <div className="border border-red-400 bg-red-100 text-red-700 py-3 px-4 rounded-lg  ">
              Password Do not match
            </div>
          </div>
        )}
        <div className="flex flex-col space-y-1">
          <label htmlFor="name" className="font-medium text-gray-600">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 py-2 pl-2 rounded-lg focus:ring-2 ring-green-500 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label htmlFor="email" className="font-medium text-gray-600">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 py-2 pl-2 rounded-lg focus:ring-2 ring-green-500 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label htmlFor="password" className="font-medium text-gray-600">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 py-2 pl-2 rounded-lg focus:ring-2 ring-green-500 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label htmlFor="password" className="font-medium text-gray-600">
            Confirm Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Confirm your password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="border border-gray-300 py-2 pl-2 rounded-lg focus:ring-2 ring-green-500 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col space-y-1 mb-1">
          <label htmlFor="password" className="font-medium text-gray-600">
            Role
          </label>
          <select
            id="role"
            name="role"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            fdprocessedid="hkzfv2"
          >
            <option value="user">User</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button
          type="submit"
          className={`w-full p-3 rounded-lg text-white text-[18px] font-medium ${submit ? "bg-gray-400 cursor-no-drop" : "bg-green-600 cursor-pointer"}`}
        >
          {submit ? "Registering....." : "Register"}
        </button>
        <span className="text-center font-medium text-[17px] text-gray-600">
          Already have an account?{" "}
          <Link to={"/login"} className="text-green-600 hover:underline">
            Login here
          </Link>
        </span>
      </form>
    </section>
  );
};
export default Register;
