import { Link } from "react-router-dom";

const AdminDashboard = () => {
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

      <main className="w-full py-10 bg-dashboard-bg">
        {/* Dashboard Container */}
        <div className="max-w-[60%] mx-auto space-y-5">
         
          {/* Welcome container */}
          <div className="px-9 py-3 bg-red-600 rounded-lg text-white space-y-0.5">
            <h2 className="text-3xl font-bold">Admin Dashboard</h2>
            <p>Welcome, Ashish Tetarwal! You have full system control</p>
          </div>

          {/* System's User Details */}
          <div className="flex flex-row justify-between">
            {/* card 1 */}
            <div className="flex flex-row w-[30%] h-19 rounded-lg items-center space-x-3 shadow-xl pr-8 bg-white">
              {/* sideline */}
              <div className="w-1 h-full bg-blue-600 rounded-tl-lg rounded-bl-lg"></div>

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

            {/* card 2 */}
             <div className="flex flex-row w-[30%] h-19 rounded-lg items-center space-x-3 shadow-xl pr-8 bg-white">
              {/* sideline */}
              <div className="w-1 h-full bg-blue-600 rounded-tl-lg rounded-bl-lg"></div>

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

            {/* card 3 */}
             <div className="flex flex-row w-[30%] h-19 rounded-lg items-center space-x-3 shadow-xl pr-8 bg-white">
              {/* sideline */}
              <div className="w-1 h-full bg-blue-600 rounded-tl-lg rounded-bl-lg"></div>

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

          {/* Admin Actions Container */}
          <div className="w-full bg-white space-y-3 shadow-lg px-8 py-4 pb-8 rounded-lg">

            {/* Heading */}
            <div className="flex space-x-3 items-center" >
              <i className="text-3xl">🔧</i>
              <h2 className="text-xl font-bold">Admin Actions</h2>
            </div>

            <ul className="space-y-3">
              <li className="py-3 px-5 bg-blue-100 rounded-lg">
                <h4 className="text-md text-blue-500 font-medium">Manage Users</h4>
                <p className="text-gray-700 text-sm">Add, edit, or remove users</p>
              </li>
              <li className="py-3 px-5 bg-purple-100 rounded-lg">
                <h4 className="text-md text-purple-800 font-medium">System Settings</h4>
                <p className="text-gray-700 text-sm">Configure system preferences</p>
              </li>
              <li className="py-3 px-5 bg-green-100 rounded-lg">
                <h4 className="text-md text-green-500 font-medium">View Logs</h4>
                <p className="text-gray-700 text-sm">Access system audit logs</p>
              </li>
              <li className="py-3 px-5 bg-red-100 rounded-lg">
                <h4 className="text-md text-red-500 font-medium">Security Settings</h4>
                <p className="text-gray-700 text-sm">Manage security configurations</p>
              </li>
            </ul>

          </div>

          {/* Admin Information Container */}
          <div className="bg-white rounded-lg px-8 py-4 space-y-2">
            <h2 className="text-xl font-bold">Admin Information</h2>
            <div className="space-x-3">
              <span className="font-medium">Name :</span>
              <span className="font-medium">Ashish Tetarwal</span>
            </div>
            <hr />
          </div>

          {/* Access Level Container */}
          <div className="w-full h-18 bg-red-100 flex justify-between items-center">
            <div className="w-1.5 h-full bg-red-400"></div>
            <div className="w-full px-5 space-x-5">
              <span className="text-3xl ">⚠️</span>
              <div className="space-x-3 inline-block">
                <span className="font-medium text-red-700">Admin Access Level :</span>
                <span className="text-red-500">You have complete access to the system</span>
              </div>
            </div>
            <div className="w-1.5 h-full bg-red-400"></div>
          </div>

        </div>

      </main>

    </section>
  );
};

export default AdminDashboard;
