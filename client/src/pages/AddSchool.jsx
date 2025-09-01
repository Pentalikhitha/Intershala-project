import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import "./AddSchool.css";

const AddSchool = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (key === "image" && data.image.length > 0) {
        formData.append("image", data.image[0]);
      } else {
        formData.append(key, data[key]);
      }
    });

    try {
      await axios.post("http://localhost:5000/addSchool", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("School added successfully!");
      reset();
    } catch (err) {
      console.error(err);
      alert("Error adding school");
    }
  };

  return (
    <div className="form-page">
      <h2>ADD SCHOOLS</h2>
      <form className="school-form" onSubmit={handleSubmit(onSubmit)}>
        
        {/* Left Column */}
        <div className="form-column">
          <label>School Name</label>
          <input type="text" {...register("name", { required: true })} placeholder="Enter school name" />
          {errors.name && <span>Name is required</span>}

          <label>Address</label>
          <input type="text" {...register("address", { required: true })} placeholder="Enter address" />
          {errors.address && <span>Address is required</span>}

          <label>City</label>
          <input type="text" {...register("city", { required: true })} placeholder="Enter city" />
          {errors.city && <span>City is required</span>}
        </div>

        {/* Right Column */}
        <div className="form-column">
          <label>State</label>
          <input type="text" {...register("state", { required: true })} placeholder="Enter state" />
          {errors.state && <span>State is required</span>}

          <label>Contact</label>
          <input type="number" {...register("contact", { required: true })} placeholder="Enter contact number" />
          {errors.contact && <span>Contact is required</span>}

          <label>Email</label>
          <input type="email" {...register("email_id", { required: true })} placeholder="Enter email" />
          {errors.email_id && <span>Valid email is required</span>}
        </div>

        {/* Full-width file upload */}
        <div className="form-full">
          <label>Upload Image</label>
          <input type="file" {...register("image", { required: true })} />
          {errors.image && <span>Image is required</span>}
        </div>

        {/* Submit */}
        <div className="form-full">
          <button type="submit">Add School</button>
        </div>
      </form>
    </div>
  );
};

export default AddSchool;
