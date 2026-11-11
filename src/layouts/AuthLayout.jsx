import authImage from "../assets/authImage.png";
import { Link, Outlet } from "react-router";
import Logo from "../components/shared/Logo";

const AuthLayout = () => {
  return (
    <div className="relative  min-h-screen w-full flex flex-col md:flex-row bg-white">
      {/* LEFT SIDE: Content & Form Panel */}
      {/* Brand Logo */}
      <div className="absolute left-10 top-1">
        <Link to={"/"}>
          <nav className="flex items-center">
            <Logo />
            <p className="font-bold -ml-3 mt-3 text-xl max-sm:border-b-4 max-sm:border-primary">
              RZap-Shift
            </p>
          </nav>
        </Link>
      </div>
      <div className="w-full md:w-[53%] flex flex-col justify-between p-8 md:p-16 lg:p-24 bg-white mt-7">
        {/* Centralized Form Container */}
        <div className="w-full max-w-sm mx-auto md:mx-0 my-auto">
          {/* Header Section */}
          <div className="mb-6">
            <h1 className="text-4xl font-extrabold text-black tracking-tight mb-1">
              Welcome Back
            </h1>
          </div>

          {/* Form Fields */}
          <form className="space-y-4">
            {/* Email Field */}
            <div className="form-control w-full">
              <label className="label px-0 pt-0 pb-1">
                <span className="label-text font-bold text-black text-xs">
                  Email
                </span>
              </label>
              <input
                type="email"
                placeholder="Email"
                className="input input-bordered w-full bg-white text-black border-gray-200 rounded-md focus:outline-none focus:border-gray-400 placeholder:text-gray-300 placeholder:font-normal h-10 min-h-10"
                required
              />
            </div>

            {/* Password Field */}
            <div className="form-control w-full">
              <label className="label px-0 pt-0 pb-1">
                <span className="label-text font-bold text-black text-xs">
                  Password
                </span>
              </label>
              <input
                type="password"
                placeholder="Password"
                className="input input-bordered w-full bg-white text-black border-gray-200 rounded-md focus:outline-none focus:border-gray-400 placeholder:text-gray-300 placeholder:font-normal h-10 min-h-10"
                required
              />
            </div>

            {/* Forgot Password Link */}
            <div className="text-left pt-0.5">
              <a
                href="#forgot"
                className="text-gray-400 text-xs font-medium underline underline-offset-4 hover:text-black"
              >
                Forget Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="btn w-full normal-case text-black font-bold border-none rounded-md h-10 min-h-10 mt-2 text-sm hover:opacity-90"
              style={{ backgroundColor: "#D2EC69" }}
            >
              Login
            </button>
          </form>

          {/* Footer Routing Elements */}
          <div className="mt-4 text-center space-y-3">
            <p className="text-gray-400 text-xs font-medium">
              Don’t have any account?{" "}
              <a
                href="#register"
                className="text-[#8FA13B] font-semibold hover:underline"
              >
                Register
              </a>
            </p>

            <div className="text-gray-300 font-medium text-xs">Or</div>

            {/* Google OAuth Option */}
            <button className="btn w-full bg-[#EAECEF] hover:bg-gray-200 text-black border-none normal-case font-bold flex items-center justify-center gap-2 rounded-md h-10 min-h-10 text-sm">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g transform="matrix(1, 0, 0, 1, 0, 0)">
                  <path
                    d="M21.35,11.1H12v2.7h5.38c-0.24,1.28 -0.96,2.37 -2.04,3.1v2.6h3.3c1.93,-1.78 3.04,-4.4 3.04,-7.4C21.68,11.75 21.56,11.4 21.35,11.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12,21c2.43,0 4.47,-0.8 5.96,-2.2l-3.3,-2.6c-0.92,0.62 -2.1,1 -3.37,1 -2.34,0 -4.33,-1.58 -5.04,-3.7H2.8v2.7C4.28,19.14 7.92,21 12,21z"
                    fill="#34A853"
                  />
                  <path
                    d="M6.96,13.5c-0.18,-0.54 -0.29,-1.11 -0.29,-1.7c0,-0.59 0.11,-1.16 0.29,-1.7V7.4H2.8C2.19,8.6 1.85,10.22 1.85,12c0,1.78 0.34,3.4 0.95,4.6L6.96,13.5z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12,6.8c1.32,0 2.5,0.45 3.44,1.35l2.58,-2.58C16.46,4.04 14.41,3.3 12,3.3c-4.08,0 -7.72,1.86 -9.2,4.1l4.16,3.2C7.67,8.38 9.66,6.8 12,6.8z"
                    fill="#EA4335"
                  />
                </g>
              </svg>
              Login with google
            </button>
          </div>
        </div>

        {/* Bottom space baseline aligner */}
        <div className="hidden md:block"></div>
      </div>

      {/* RIGHT SIDE: Decorative Vector Panel */}
      <div className="w-full md:w-[47%] bg-[#F9FBF6] flex items-center justify-center p-8 md:p-12">
        <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
          {/* 
            You can drop your delivery vector illustration image asset directly here. 
            Example standard layout node:
          */}
          <img
            src={authImage}
            alt="ZapShift Logistics Illustration"
            className="w-full h-auto object-contain max-h-[80vh]"
            onError={(e) => {
              // Graceful placeholder fallback if image path isn't mapped yet
              e.target.style.display = "none";
            }}
          />
          {/* Visual temporary skeleton if image source isn't linked */}
          {/* <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none border-2 border-dashed border-[#8FA13B] rounded-full p-8 m-8">
            <span className="text-[#8FA13B] text-xs font-bold tracking-widest uppercase">
              Illustration Container
            </span>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
