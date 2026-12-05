import { Link, NavLink } from "react-router";
import Logo from "../../../components/shared/Logo";
import useAuth from "../../../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();

  const handleSignOut = () => {
    logOut()
      .then()
      .catch((error) => {
        console.log(error);
      });
  };

  const list = (
    <>
      <NavLink
        to={"/services"}
        className={({ isActive }) =>
          isActive ? "border-b text-green-500" : ""
        }
      >
        <li className={"hover:bg-base-300 px-4 py-2 font-semibold rounded"}>
          {" "}
          Services
        </li>
      </NavLink>

      <NavLink
        to={"/coverage"}
        className={({ isActive }) =>
          isActive ? "border-b text-green-500" : ""
        }
      >
        <li className={"hover:bg-base-300 px-4 py-2 font-semibold rounded"}>
          {" "}
          Coverage
        </li>
      </NavLink>

      <NavLink
        to={"/aboutUs"}
        className={({ isActive }) =>
          isActive ? "border-b text-green-500" : ""
        }
      >
        <li className={"hover:bg-base-300 px-4 py-2 font-semibold rounded"}>
          {" "}
          About Us
        </li>
      </NavLink>

      <NavLink
        to={"/pricing"}
        className={({ isActive }) =>
          isActive ? "border-b text-green-500" : ""
        }
      >
        <li className={"hover:bg-base-300 px-4 py-2 font-semibold rounded"}>
          {" "}
          Pricing
        </li>
      </NavLink>
      <NavLink
        to={"/send-parcel"}
        className={({ isActive }) =>
          isActive ? "border-b text-green-500" : ""
        }
      >
        <li className={"hover:bg-base-300 px-4 py-2 font-semibold rounded"}>
          {" "}
          Send Parcels
        </li>
      </NavLink>

      <NavLink
        to={"/be-a-rider"}
        className={({ isActive }) =>
          isActive ? "border-b text-green-500" : ""
        }
      >
        <li className={"hover:bg-base-300 px-4 py-2 font-semibold rounded"}>
          {" "}
          Be a Rider
        </li>
      </NavLink>
    </>
  );

  return (
    <div>
      <div className="navbar w-11/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                aria-label="Menu"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="flex flex-col gap-1 dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {list}
            </ul>
          </div>
          <Link to={"/"} className="text-xl">
            <div className="relative">
              <Logo />
            </div>
            <span className="font-bold absolute top-6 lg:top-6 lg:left-8 max-lg:left-22 max-sm:left-15 text-xs md:text-xl text-black">
              RZap-Shift
            </span>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="flex gap-2">{list}</ul>
        </div>
        <div className="navbar-end gap-2">
          {user ? (
            <Link
              onClick={handleSignOut}
              className="btn btn-xs sm:btn-sm md:btn-md "
            >
              Sign Out
            </Link>
          ) : (
            <Link to={"/login"} className="btn btn-xs sm:btn-sm md:btn-md ">
              Sign In
            </Link>
          )}

          <Link
            to={"/be-a-rider"}
            className="btn bg-primary btn-xs sm:btn-sm md:btn-md"
          >
            Be a rider
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
