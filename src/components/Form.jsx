import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Input from "./Input";
import { useNavigate } from "react-router-dom";

const Form = ({ forms }) => {
  const navigate = useNavigate();
  useEffect(()=>{
    if(forms.value){
        navigate("/homepage")
    } 
  },[forms.value, navigate])
  const [loginError, setLoginError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    if (
      data.email === "MohamadDimasPrayoga@gmail.com" &&
      data.password === "Yoga123"
    ) {
      forms.setValue(data);
      localStorage.setItem("user", JSON.stringify(data));
      setLoginError("");
      navigate("/homepage");
    } else {
      setLoginError("Email atau password salah!");
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        register={register}
        name="email"
        type="email"
        label="Email"
        placeholder="Masukan Email Anda..."
        rules={{ required: "Email wajib diisi" }}
        error={errors.email}
      />
      <Input
        register={register}
        name="password"
        type="password"
        label="Password"
        placeholder="Masukan Password Anda..."
        rules={{ required: "Password wajib diisi" }}
        error={errors.password}
      />

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-lg mt-2 hover:bg-blue-600"
      >
        Login
      </button>
      {loginError && (
        <div className="text-red-500 text-sm mt-3 text-center">
          {loginError}
        </div>
      )}
    </form>
  );
};

export default Form;
