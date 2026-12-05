import React from "react";
import { useForm } from "react-hook-form";

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleSendParcel = (data) => {
    console.log(data);
  };

  return (
    <div>
      <h2 className="text-5xl font-bold">Send A Parcel</h2>
      <form onSubmit={handleSubmit(handleSendParcel)}>
        {/* Document */}
        <div></div>
        {/* Parcel info: name and weight info */}
        <div></div>

        {/* two column */}
        <div>
          {/* sender info */}
          <div></div>
          {/* receiver info */}
          <div></div>
        </div>
        {/* submit button */}
      </form>
    </div>
  );
};

export default SendParcel;
