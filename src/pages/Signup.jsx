import React from 'react'
import Input from '../components/Input';
import { Link } from 'react-router-dom';

function Signup() {
  const handleSubmit = (e) => {
    e.preventDefault();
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
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <div className="mb-4">
          <Input
            type="email"
            name="email"
            placeholder="ایمیل"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <div className="mb-4">
          <Input
            type="password"
            name="password"
            placeholder="رمز عبور"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <div className="mb-6">
          <Input
            type="password"
            name="confirmPassword"
            placeholder="تکرار رمز عبور"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all font-medium"
        >
          ثبت‌نام
        </button>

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
