import React, { useState } from 'react'
import Input from '../components/Input';
import { Link, useNavigate } from 'react-router-dom';
import { SignupUserAPI } from '../services/userAPIService';
import { useFormik } from 'formik';
import { signupSchema } from '../signupSchema/signupSchema';

const initialValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};


function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { values, handleChange, handleSubmit, errors , touched} = useFormik({
    initialValues,
    validationSchema: signupSchema,
    onSubmit: async (values) => {
      setError("");
      const newUser = {
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      };
      try {
        setLoading(true);
        const result = await SignupUserAPI(newUser);
        console.log("user created:", result);
        navigate("/");
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    },
  });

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
            value={values.fullName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
          {touched.fullName && errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
        </div>

        <div className="mb-4">
          <Input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="ایمیل"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
          {touched.email && errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        <div className="mb-4">
          <Input
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            placeholder="رمز عبور"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
          {touched.password && errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        </div>

        <div className="mb-6">
          <Input
            type="password"
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            placeholder="تکرار رمز عبور"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-right"
          />
          {touched.confirmPassword && errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all font-medium"
        >
          {loading ? "در حال ارسال..." : "تایید"}
        </button>
          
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

