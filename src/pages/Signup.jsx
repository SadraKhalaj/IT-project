import React, { useState } from 'react'
import Input from '../components/Input';
import { Link, useNavigate } from 'react-router-dom';
import { SignupUserAPI } from '../services/userAPIService';

function Signup() {
  const navigate = useNavigate();

   const [fullName,setFullName] = useState([])
    const [email,setEmail] = useState([])
    const [password,setPassword] = useState([])
    const [confirmPassword,setConfirmPassword] = useState([])

    const [error,setError] = useState("")
    const [loading,setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const newUser = {
      fullName,
      email,
      password
    }
    try {
      setLoading(true)
      const result = await SignupUserAPI(newUser)
      console.log("user created:",result)
      navigate("/")
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false)
    }
  };


  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm"
        dir="rtl"
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          ایجاد حساب کاربری
        </h2>

        <div className="mb-4">
          <Input
            type="text"
            name="fullName"
            placeholder="نام و نام خانوادگی"
            value={fullName}
            onChange={(e)=> setFullName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <div className="mb-4">
          <Input
            type="email"
            name="email"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
            placeholder="ایمیل"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <div className="mb-4">
          <Input
            type="password"
            name="password"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            placeholder="رمز عبور"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <div className="mb-6">
          <Input
            type="password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e)=> setConfirmPassword(e.target.value)}
            placeholder="تکرار رمز عبور"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <Input
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all font-medium"
          placeholder="ثبت‌نام"
          value={loading ? "در حال ارسال..." : "تایید"}
        />
          
            {error && <p className="text-red-500 text-center mt-2">{error}</p>}
        

        <p className="text-sm text-gray-500 mt-4 text-center">
          قبلاً ثبت‌نام کرده‌اید؟
           <Link to="/login" className="text-blue-600 mr-1 hover:underline">
         ورود
         </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
