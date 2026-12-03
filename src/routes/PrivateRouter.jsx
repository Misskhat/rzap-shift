import React, { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { Lottie } from "lottie-react";
import { Navigate, useLocation } from "react-router";

const PrivateRouter = ({ children }) => {
  const [animationData, SetAnimationData] = useState("");
  const location = useLocation();
  console.log(location);

  useEffect(() => {
    fetch("/loading.json")
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
        SetAnimationData(data);
      })
      .catch((error) => console.log(error));
  }, []);
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        {animationData ? (
          <Lottie animationData={animationData} loop={true} className="w-40" />
        ) : (
          <p>Loading...</p>
        )}
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate to={"/login"} state={location.pathname} replace></Navigate>
    );
  }
  return children;
};

export default PrivateRouter;
