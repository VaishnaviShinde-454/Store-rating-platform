import { useState } from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

function AddStore() {
  const navigate = useNavigate();

  const [formData, setFormData]
    = useState({
      name: "",
      email: "",
      address: "",
      owner_id: "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token =
        localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/store/add",

        formData,

        {
          headers: {
            authorization: token,
          },
        }
      );

      const navigate = useNavigate();

    }catch (error) {

  console.log(error);

  alert(
    error.response?.data?.message ||
    "Failed"
  );
}
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card p-4 shadow">

            <h2 className="text-center mb-4">
              Add Store
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Store Name"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="email"
                name="email"
                placeholder="Store Email"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="text"
                name="address"
                placeholder="Address"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="number"
                name="owner_id"
                placeholder="Owner ID"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <button
                className="btn btn-dark w-100"
              >
                Add Store
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddStore;