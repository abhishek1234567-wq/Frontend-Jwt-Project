import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <section className="w-full h-full bg-linear-to-br from-blue-500 to-purple-600 overflow-x-hidden">
      {/* Navigation Bar */}
      <nav className="w-full bg-blue-600 shadow-lg text-white">
        <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-2.5">
          <div>
            <span className="text-lg lg:text-2xl font-bold">JWT Auth</span>
          </div>

          <div className="flex flex-row space-x-2 lg:space-x-5">
            <Link
              to={"/login"}
              className="bg-white text-blue-600 px-6 py-2.5 rounded-md text-[17px]"
            >
              Login
            </Link>
            <Link
              to={"/register"}
              className="bg-green-500 text-white px-6 py-2.5 rounded-md text-[17px]"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="w-full h-full flex items-center">
        <div className="max-w-[80%] mx-auto flex flex-col gap-7 ">
          <h1 className="text-white text-4xl font-bold text-center lg:text-6xl">
            JWT Authentication System
          </h1>
          <h4 className="text-white text-2xl mx-auto text-center">
            Role-Based Access Control with MERN Stack
          </h4>
          <div className="bg-white rounded-lg p-8 space-y-5 w-full shadow-lg">
            <h3 className=" text-black text-2xl font-bold text-center">
              Features
            </h3>
            <ul className="space-y-3">
              <li className="space-x-4">
                <i className="text-green-600 font-bold">✓</i>
                <span>Secure JWT token-based authentication</span>
              </li>
              <li className="space-x-4">
                <i className="text-green-600 font-bold">✓</i>
                <span>Three role levels: User, Manager, and Admin</span>
              </li>
              <li className="space-x-4">
                <i className="text-green-600 font-bold">✓</i>
                <span>Protected routes with role-based authorization</span>
              </li>
              <li className="space-x-4">
                <i className="text-green-600 font-bold">✓</i>
                <span>Responsive design with Tailwind CSS</span>
              </li>
            </ul>
          </div>
          <div className="mx-auto space-x-8">
            <button
              className="bg-white text-blue-600 px-8 py-3.5 rounded-md text-[17px]"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              className="bg-green-500 text-white px-8 py-3.5 rounded-md text-[17px]"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </div>
        </div>
      </main>
    </section>
  );
};

export default Home;
