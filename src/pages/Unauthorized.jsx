import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full text-center">
        <p className="text-sm font-semibold tracking-widest text-red-500 uppercase mb-3">
          Error 403
        </p>

        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Access denied
        </h1>

        <p className="text-slate-500 mb-8">
          You don't have permission to view this page. If you think this is a
          mistake, contact your administrator.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Link
            to={"/"}
            className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Go home
          </Link>
          <Link
            to={"/login"}
            className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
