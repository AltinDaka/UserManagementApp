import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../users.js";

const AddUser = () => {
  const [formData, setFormData] = useState({ name: "", email: "", company: { name: "" } });
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      dispatch(addUser(formData));
      navigate("/");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Add New User</h2>
      <form onSubmit={handleSubmit} className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-5"> 
          <div className="mb-3">
            <label className="form-label">Name *</label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Email *</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Company</label>
            <input
              type="text"
              className="form-control"
              value={formData.company.name}
              onChange={(e) => setFormData({ ...formData, company: { name: e.target.value } })}
            />
          </div>
          <button type="submit" className="btn btn-success w-100">Add User</button>
        </div>
      </form>
    </div>
  );
};

export default AddUser;