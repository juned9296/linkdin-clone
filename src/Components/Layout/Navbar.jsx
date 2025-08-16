import { Link } from "react-router-dom";
import { Bell, Home, LogOut, User, Users, Search } from "lucide-react"; // Importing Lucide icons

const Navbar = () => {
  // Temporary logged-in state for testing
  const isLoggedIn = true;

  return (
    <nav className="shadow-lg sticky top-0 z-10 bg-white" style={{ fontFamily: "var(--primary-font)" }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-blue-500">
                  <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                </svg>
              </div>
            </Link>
          </div>

          <div className="flex flex-grow items-center mx-4">
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-10 pr-4 py-2 border rounded-lg text-input focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out shadow-md"
                style={{
                  backgroundColor: "var(--input-bg-color)",
                  color: "var(--input-text-color)",
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-6">
            {isLoggedIn ? (
              <>
                <Link to="/" className="flex flex-col items-center hover:bg-gray-100 rounded-md p-2 transition duration-200">
                  <Home size={24} className="text-gray-700 hover:text-blue-500" />
                  <span className="text-xs hidden md:block">Home</span>
                </Link>
                <Link to="/network" className="flex flex-col items-center hover:bg-gray-100 rounded-md p-2 transition duration-200">
                  <Users size={24} className="text-gray-700 hover:text-blue-500" />
                  <span className="text-xs hidden md:block">My Network</span>
                </Link>
                <Link to="/notifications" className="flex flex-col items-center hover:bg-gray-100 rounded-md p-2 transition duration-200">
                  <Bell size={24} className="text-gray-700 hover:text-blue-500" />
                  <span className="text-xs hidden md:block">Notifications</span>
                </Link>
                <Link to={`/profile/username`} className="flex flex-col items-center hover:bg-gray-100 rounded-md p-2 transition duration-200">
                  <User size={24} className="text-gray-700 hover:text-blue-500" />
                  <span className="text-xs hidden md:block">Me</span>
                </Link>
                <button
                  className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md p-2 transition duration-200"
                  onClick={() => {
                    /* logout logic */
                  }}
                >
                  <LogOut size={24} />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost hover:bg-gray-100">
                  Sign In
                </Link>
                <Link to="/signup" className="btn btn-primary">
                  Join now
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
 