import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = ({
  type,
  id,
  name,
  label,
  register,
  rules,
  error,
  placeholder,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <main className="mb-4">
      <label htmlFor={id} className="block mb-1 text-xl font-medium">
        {label}
      </label>

      <div className="relative">
        <input
          type={type === "password" && showPassword ? "text" : type}
          id={id}
          placeholder={placeholder}
          {...register(name, rules)}
          className="w-full pl-3 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm bg-white"
        />

        {type === "password" && (
          <button
            type="button"
            onClick={togglePassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-500"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </main>
  );
};

export default Input;
