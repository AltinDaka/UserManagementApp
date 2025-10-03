import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "axios";
import { setUsers, searchUsers, sortUsers, deleteUser } from "../users.js";
import "../UsersList.css";

const UsersList = () => {
  const dispatch = useDispatch();
  const { users, searchTerm, sortBy } = useSelector((state) => state.users);

  useEffect(() => {
    const fetchUsers = async () => {
      if (users.length === 0) {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        dispatch(setUsers(response.data));
      }
    };
    fetchUsers();
  }, [dispatch, users.length]);

  const filteredUsers = users
    .filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'email') return a.email.localeCompare(b.email);
      return 0;
    });

  const handleSearch = (e) => dispatch(searchUsers(e.target.value));
  const handleSort = (e) => dispatch(sortUsers(e.target.value));
  const handleDelete = (id) => dispatch(deleteUser(id));

  if (users.length === 0) return <div className="container mt-5"><p className="text-center">Loading...</p></div>;

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Users</h2>
      <div className="row mb-4 g-3"> 
        <div className="col-12 col-lg-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        <div className="col-12 col-lg-4">
          <select className="form-select" value={sortBy || ''} onChange={handleSort}>
            <option value="">Sort By...</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
          </select>
        </div>
      </div>
      <div className="row g-4"> 
        {filteredUsers.map((user) => (
          <div key={user.id} className="col-12 col-sm-6 col-md-4"> 
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{user.name}</h5>
                <p className="card-text flex-grow-1"><strong>Email:</strong> {user.email}</p>
                <p className="card-text"><strong>Company:</strong> {user.company.name}</p>
                <div className="mt-auto"> 
                  <Link to={`/user/${user.id}`} className="btn btn-primary me-2 mb-1 w-100 w-md-auto">Details</Link> 
                  <button className="btn btn-danger w-100 w-md-auto" onClick={() => handleDelete(user.id)}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersList;