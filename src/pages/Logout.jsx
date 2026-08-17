import { useNavigate } from "react-router";
import useAuth from "../context/AuthContext";

const Logout = () => {
  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = () => {
    const res = logout();
    if (res.success) {
      navigate("/");
    }
  };

  return (
    <div className="w-full h-screen bg-background flex justify-center items-center">
      <div className="max-w-[85%] bg-white px-7 py-9 rounded-lg text-center space-y-10">
        <div>
          <span className="text-5xl">🤦‍♂️</span>
          <h2 className="text-3xl mt-2 font-bold">Logout</h2>
        </div>
        <div className="space-y-4">
          <p className="text-2xl">Hi Ashish Tetarwal!</p>
          <h3 className="text-lg font-medium">
            Are you sure you want to logout from the app
          </h3>
          <div className="space-x-5 lg:space-x-10">
            <button
              className="border border-gray-500 px-8 py-3 rounded-lg text-lg"
              onClick={() => navigate("/user-dashboard")}
            >
              No
            </button>
            <button
              className="px-8 py-3 rounded-lg text-lg text-white bg-blue-600"
              onClick={() => handleLogout()}
            >
              Yes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
