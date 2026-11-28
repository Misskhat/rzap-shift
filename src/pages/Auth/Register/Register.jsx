import { useForm } from "react-hook-form";
import { Link } from "react-router";
import useAuth from "../../../hooks/useAuth";

//TODO: Use react hookform and implement validation.

const Register = () => {
  const { registerUser } = useAuth();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const handleRegistration = (data) => {
    const { email, password } = data;
    console.log("Registration form", email, password);
    registerUser(email, password)
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="w-full bg-white">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-black mb-2 tracking-tight">
          Welcome Back
        </h1>
        <p className="text-gray-700 mb-8 text-[15px]">Register with ZapShift</p>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit(handleRegistration)}>
          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="Email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C6E86C] focus:border-transparent transition-all"
            />
            {errors.email?.type === "required" && (
              <p className="text-red-500">Email id is required.</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Password
            </label>
            <input
              type="password"
              {...register("password", { required: true, minLength: 6 })}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C6E86C] focus:border-transparent transition-all"
            />
            {errors.password?.type === "required" && (
              <p className="text-red-500">Password is required.</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-red-500">Password must be 6 digit.</p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="pt-1">
            <a
              href="#"
              className="text-gray-600 text-[15px] underline decoration-gray-400 underline-offset-4 hover:text-gray-900 transition-colors"
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#C6E86C] hover:bg-[#b8db5b] text-black font-medium text-[15px] py-3.5 rounded-lg transition-colors mt-2"
          >
            Register
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-6 text-[15px] text-gray-600 text-center">
          Don't have any account?{" "}
          <Link
            to={"/login"}
            className="text-[#8DB53F] font-medium hover:underline"
          >
            Login
          </Link>
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center my-2">
          <span className="text-gray-500 text-sm px-4 bg-white">Or</span>
        </div>

        {/* Google Login Button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 bg-[#F3F4F6] hover:bg-[#e5e7eb] text-gray-800 font-medium text-[15px] py-3.5 rounded-lg transition-colors border border-transparent"
        >
          {/* Google Icon SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="w-5 h-5"
          >
            <path
              fill="#FFC107"
              d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
            />
            <path
              fill="#FF3D00"
              d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
            />
            <path
              fill="#4CAF50"
              d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
            />
            <path
              fill="#1976D2"
              d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
            />
          </svg>
          Register with google
        </button>
      </div>
    </div>
  );
};

export default Register;
