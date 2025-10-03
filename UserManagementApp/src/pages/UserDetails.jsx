import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { updateUser } from "../users.js";
import "../UserDetails.css";

const UserDetails = () => {
  const { id } = useParams();
  const { users } = useSelector((state) => state.users);
  const user = users.find(u => u.id === parseInt(id));
  const dispatch = useDispatch();

  if (!user) return <div className="container mt-5"><p className="text-center">User not found</p></div>;

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const newName = form.querySelector('input[name="name"]').value;
    dispatch(updateUser({ id: user.id, updates: { name: newName } }));
  };

  return (
    <div className="container my-5">
      <Link to="/" className="btn btn-secondary mb-3 d-block d-md-inline-block">Back to List</Link> 
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6"> 
          <div className="card h-100">
            <div className="card-header bg-primary text-white text-center">
              <h2 className="mb-0">{user.name}</h2>
            </div>
            <div className="card-body">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Website:</strong> {user.website}</p>
              <h5>Address</h5>
              <p>{user.address.street}, {user.address.city}, {user.address.zipcode}</p>
              <form onSubmit={handleUpdate} className="mt-3">
                <div className="mb-3">
                  <label className="form-label">Update Name</label>
                  <input type="text" className="form-control w-100" name="name" defaultValue={user.name} />
                </div>
                <button type="submit" className="btn btn-success w-100 w-md-auto">Update</button> 
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;