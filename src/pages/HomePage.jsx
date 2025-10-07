import React, { useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut, Mail, User as UserIcon } from "lucide-react";
const HomePage = () => {
  return (
    <AuthContext.Consumer>
      {(user) => <DataUser user={user} />}
    </AuthContext.Consumer>
  );
};

const DataUser = ({ user }) => {
  const navigate = useNavigate();
  console.log(user.value);
  useEffect(() => {
    if (user.value === null) {
      navigate("/");
    }
  }, [navigate, user.value]);
  const handleLogOut = () => {
    window.localStorage.removeItem("user");
    user.setValue(null);
    navigate("/");
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-32 relative">
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          <div className="relative -mt-16 flex justify-center">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
              <UserIcon className="w-16 h-16 text-white" strokeWidth={1.5} />
            </div>
          </div>
          <div className="px-8 pb-8 pt-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Hello! 👋</h2>
            <p className="text-gray-500 text-sm mb-6">
              Welcome back to your dashboard
            </p>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <Mail className="w-5 h-5 text-blue-500" />
                <p className="font-medium">{user.value.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-blue-600">24</p>
                <p className="text-xs text-gray-600">Days Active</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-purple-600">Pro</p>
                <p className="text-xs text-gray-600">Member</p>
              </div>
            </div>

            <button
              onClick={handleLogOut}
              className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
            >
              <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Logout</span>
            </button>
            <p className="text-xs text-gray-400 mt-4">
              Last login: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
