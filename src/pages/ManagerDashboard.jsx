import { Link } from "react-router-dom";

const ManagerDashboard = () => {
  return (
    <section className="w-full h-full overflow-x-hidden">
      {/* Navbar */}
      <nav className="w-full bg-blue-600 text-white">
        <div className="max-w-[83%] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-3.5">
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

      <main className="w-full h-[92.78%] py-10 bg-dashboard-bg-dark">
        {/* Dashboard Container */}
        <div className="max-w-[60%] mx-auto space-y-5">
          {/* Welcome container */}
          <div className="px-9 py-5 bg-purple-600 rounded-lg text-white space-y-0.5">
            <h2 className="text-3xl font-bold">Manager Dashboard</h2>
            <p>Welcome, Ashish Tetarwal! Manage your team effictively</p>
          </div>

          {/* System Details */}
          <div className="flex flex-row justify-between">
            {/* card 1 */}
            <div className="flex flex-row w-[48%] h-19 rounded-lg items-center space-x-3 shadow-xl pr-8 bg-white">
              {/* sideline */}
              <div className="w-1 h-full bg-blue-600 rounded-tl-lg rounded-bl-lg"></div>

              {/* content Part */}
              <div className="w-full flex flex-row justify-between">
                {/* content left part */}
                <div>
                  <p className="text-sm font-bold text-gray-600">
                    Team Members
                  </p>
                  <p className="text-2xl font-bold">10</p>
                </div>

                {/* content right part */}
                <div className="md:text-3xl lg:text-5xl">😎</div>
              </div>
            </div>

            {/* card 2 */}
            <div className="flex flex-row w-[48%] h-19 rounded-lg items-center space-x-3 shadow-xl pr-8 bg-white">
              {/* sideline */}
              <div className="w-1 h-full bg-purple-600 rounded-tl-lg rounded-bl-lg"></div>

              {/* content Part */}
              <div className="w-full flex flex-row justify-between">
                {/* content left part */}
                <div>
                  <p className="text-sm font-bold text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold">100</p>
                </div>

                {/* content right part */}
                <div className="md:text-3xl lg:text-5xl">😎</div>
              </div>
            </div>
          </div>

          {/* Recent Activity Container */}
          <div className="w-full bg-white space-y-5 shadow-lg px-8 py-4 pb-8 rounded-lg">
            {/* Heading */}
            <div className="space-x-3 items-center">
              <span className="text-3xl">📝</span>
              <h2 className="inline-block text-xl font-bold">
                Recent Activities
              </h2>
            </div>

            <ul className="space-y-3">
              <li className="flex flex-row items-center space-x-3 pl-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <p className="text-gray-700 text-lg">
                  Approved project Proposal from Team A
                </p>
              </li>
              <li className="flex flex-row items-center space-x-3 pl-2">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <p className="text-gray-700 text-lg">
                  Reviewed performance reports
                </p>
              </li>
              <li className="flex flex-row items-center space-x-3 pl-2">
                <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                <p className="text-gray-700 text-lg">
                  Scheduled team meeting for next week
                </p>
              </li>
              <li className="flex flex-row items-center space-x-3 pl-2">
                <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                <p className="text-gray-700 text-lg">
                  Assigned new tasks to team members
                </p>
              </li>
            </ul>
          </div>

          {/* Manager Access Level Container */}
          <div className="w-full h-18 bg-blue-100 flex justify-between items-center">
            <div className="w-1.5 h-full bg-blue-400"></div>
            <div className="w-full px-5 space-x-5 flex items-center">
              <span className="text-3xl ">ℹ️</span>
              <div className="space-x-3 inline-block">
                <span className="font-medium text-blue-700">
                  Admin Access Level :
                </span>
                <span className="text-blue-500">
                  You have complete access to the system
                </span>
              </div>
            </div>
            <div className="w-1.5 h-full bg-blue-400"></div>
          </div>

          {/* Dashboard Navigation Buttons */}
          <div className="space-x-8 py-5">
            <Link
              to={"/user-dashboard"}
              className="text-white bg-blue-600 px-8 py-3.5 rounded-md text-[17px] font-medium"
            >
              View User Dashboard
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

export default ManagerDashboard;
