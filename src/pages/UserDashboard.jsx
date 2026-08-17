import { Link } from "react-router-dom";

const UserDashboard = () => {
  return (
    <section className="w-full h-full overflow-x-hidden">
      {/* Navbar */}
      <nav className="w-full bg-blue-600 text-white">
        <div className="max-w-[80%] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-3.5">
          <div>
            <span className="text-2xl font-bold">JWT Auth</span>
          </div>
          <div>
            <Link
              to={"/logout"}
              className="bg-red-500 text-white px-6 py-2 rounded-md text-[17px]"
            >
              Logout
            </Link>
          </div>
        </div>
      </nav>

      <main className="w-full h-full py-5 bg-dashboard-bg-dark">
        {/* Dashboard Container */}
        <div className="max-w-[60%] mx-auto space-y-5">
          {/* Welcome container */}
          <div className="px-9 py-5 rounded-lg text-black space-y-1.5 bg-white">
            <h2 className="text-3xl font-bold">User Dashboard</h2>
            <p className="text-lg">Welcome, Ashish Tetarwal!</p>
          </div>

          {/* User Tasks */}
          <div className="w-full flex flex-row rounded-lg items-center bg-blue-500 text-white px-10 py-5 justify-between">
            {/* content left part */}
            <div className="space-y-0.5">
              <p className="text-md font-normal">My Tasks</p>
              <p className="text-4xl font-bold">100</p>
            </div>

            {/* content right part */}
            <div className="md:text-3xl lg:text-5xl">😎</div>
          </div>

          {/* User Information Container */}
          <div className="w-full bg-white space-y-6 p-8 rounded-lg">
            {/* Heading */}
            <h2 className="text-2xl font-bold">Your Information</h2>

            <ul className="space-y-4">
              <li className="flex flex-row items-center space-x-11 text-gray-600 ">
                <span className="text-lg font-medium">Name :</span>
                <span className="text-lg font-medium">Ashish Tetarwal</span>
              </li>
              <div className="h-0.5 w-full bg-gray-300"></div>
              <li className="flex flex-row items-center space-x-11 text-gray-600 ">
                <span className="text-lg font-medium">Email :</span>
                <span className="text-lg font-medium">
                  bhootpisach418@gmail.com
                </span>
              </li>
              <div className="h-0.5 w-full bg-gray-300"></div>
              <li className="flex flex-row items-center space-x-11 text-gray-600 ">
                <span className="text-lg font-medium">Role :</span>
                <div className="inline-block bg-blue-200 px-2 py-1 rounded-2xl">
                  <span className="text-lg font-medium">Admin</span>
                </div>
              </li>
              <div className="h-0.5 w-full bg-gray-300"></div>
            </ul>
          </div>

          {/* User Access Level Container */}
          <div className="w-full h-18 bg-amber-100 flex justify-between items-center">
            <div className="w-1.5 h-full bg-amber-400"></div>
            <div className="w-full px-5 space-x-5 flex items-center">
              <span className="text-3xl ">ℹ️</span>
              <div className="space-x-3 inline-block">
                <span className="font-medium text-amber-700">
                  User Access Level :
                </span>
                <span className="text-amber-500">
                  You have complete access to the system
                </span>
              </div>
            </div>
            <div className="w-1.5 h-full bg-amber-400"></div>
          </div>

          {/* Dashboard Navigation Buttons */}
          <div className="space-x-8 py-5">
            <Link
              to={"/manager-dashboard"}
              className="text-white bg-purple-600 px-8 py-3.5 rounded-md text-[17px] font-medium"
            >
              Go To Manager Dashboard
            </Link>
            <Link
              to={"/admin-dashboard"}
              className="bg-red-500 text-white px-8 py-3.5 rounded-md text-[17px] font-medium"
            >
              Go To Admin Dashboard
            </Link>
          </div>
        </div>
      </main>
    </section>
  );
};

export default UserDashboard;
