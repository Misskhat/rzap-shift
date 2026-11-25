import { Link, Outlet } from "react-router";
import authImage from "../assets/authImage.png";

import Logo from "../components/shared/Logo";

const AuthLayout = () => {
  return (
    <div className="min-h-screen w-11/12 mx-auto">
      <nav className="my-2">
        <Link to={"/"} className="flex items-center">
          <Logo></Logo>
          <span className="font-bold text-xl -ml-3 mt-3">RZap-Shift</span>
        </Link>
      </nav>
      <div className="flex justify-center gap-20 items-center w-11/12 mx-auto">
        {/* Left section login / registration form */}
        <div className="flex-1 max-w-md ">
          <Outlet />
        </div>
        {/* Right section Image */}
        <div className="items-center justify-center">
          <img src={authImage} alt="authImage" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
