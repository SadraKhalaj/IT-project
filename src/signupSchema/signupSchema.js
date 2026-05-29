import * as yup from "yup";


export const signupSchema = yup.object({
  fullName: yup.string().min(3, "حدافل 3 حرف").required("نام و نام خانوادگی الزامی است"),
  email: yup.string().email("ایمیل معتبر نیست").required("ایمیل الزامی است"),
  password: yup.string().min(6, "رمز عبور باید دارای حداقل 6 کاراکتر و 1 حرف باشد").required("رمز عبور الزامی است"),
  confirmPassword: yup.string()
    .oneOf([yup.ref("password"), null], "رمز عبور و تکرار آن یکسان نیستند")
    .required("تکرار رمز عبور الزامی است"),
});