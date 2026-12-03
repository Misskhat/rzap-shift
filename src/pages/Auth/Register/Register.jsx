import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../../hooks/useAuth";
import SignInWithGoogle from "../SignInWithGoogle/SignInWithGoogle";
import axios from "axios";

const Register = () => {
  const { registerUser, updateUser } = useAuth();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  const location = useLocation();
  const navigate = useNavigate();

  const handleRegistration = (data) => {
    const { name, photo, email, password } = data;

    //collect the image from file.
    const imageFile = photo[0];

    // new user register
    registerUser(email, password)
      .then((result) => {
        console.log(result);

        // make the image in form data for post.
        const formData = new FormData();
        formData.append("image", imageFile);

        // image api url setup
        const image_api_url = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;

        // post the image and update user
        axios.post(image_api_url, formData).then((res) => {
          console.log("After image upload", res.data.data.url);
          const profile = {
            displayName: name,
            photoURL: res.data.data.url,
          };
          updateUser(profile)
            .then(() => {
              console.log("User update successfully.");
            })
            .catch((error) => console.log("error from update user: ", error));
        });

        navigate(location.state || "/");
      })
      .catch((error) => {
        console.log("error from register: ", error);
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
          {/* Name Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Name
            </label>
            <input
              type="text"
              {...register("name", { required: true })}
              placeholder="Your Name (Exm: Mishkat Hossain)"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C6E86C] focus:border-transparent transition-all"
            />
            {errors.name?.type === "required" && (
              <p className="text-red-500">Name id is required.</p>
            )}
          </div>

          {/* Photo Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Photo
            </label>
            <input
              type="file"
              {...register("photo")}
              className="file-input w-full rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C6E86C] focus:border-transparent transition-all"
            />
          </div>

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
        <SignInWithGoogle></SignInWithGoogle>
      </div>
    </div>
  );
};

export default Register;
