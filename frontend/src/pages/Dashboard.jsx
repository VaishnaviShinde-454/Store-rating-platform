import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard() {

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const [stats, setStats] =
    useState({
      totalUsers: 0,
      totalStores: 0,
      totalRatings: 0,
    });

  const [users, setUsers] =
    useState([]);

  const [stores, setStores] =
    useState([]);

  const fetchStats = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:5000/api/dashboard/stats"
        );

      setStats(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const fetchUsers = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:5000/api/auth/users"
        );

      setUsers(response.data.users);

    } catch (error) {

      console.log(error);
    }
  };

  const fetchStores = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:5000/api/store"
        );

      setStores(response.data.stores);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchStats();
    fetchUsers();
    fetchStores();

  }, []);

  return (

    <div className="container-fluid mt-4">

      <h2 className="fw-bold mb-4">
        Admin Dashboard
      </h2>

      <ul className="nav nav-tabs mb-4">

        <li className="nav-item">

          <button
            className={
              activeTab === "dashboard"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              setActiveTab("dashboard")
            }
          >
            Dashboard
          </button>

        </li>

        <li className="nav-item">

          <button
            className={
              activeTab === "users"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              setActiveTab("users")
            }
          >
            Users
          </button>

        </li>

        <li className="nav-item">

          <button
            className={
              activeTab === "stores"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              setActiveTab("stores")
            }
          >
            Stores
          </button>

        </li>

      </ul>

      {activeTab === "dashboard" && (

        <div className="row">

          <div className="col-md-4">

            <div className="card shadow text-center p-4">

              <h5>Total Users</h5>

              <h2>{stats.totalUsers}</h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow text-center p-4">

              <h5>Total Stores</h5>

              <h2>{stats.totalStores}</h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow text-center p-4">

              <h5>Total Ratings</h5>

              <h2>{stats.totalRatings}</h2>

            </div>

          </div>

        </div>
      )}

      {activeTab === "users" && (

        <div className="card shadow p-3">

          <div className="d-flex justify-content-end mb-3">

            <Link
              to="/signup"
              className="btn btn-primary"
            >
              Add New User
            </Link>

          </div>

          <table className="table table-bordered table-hover">

            <thead className="table-light">

              <tr>

                <th>Name</th>

                <th>Email</th>

                <th>Role</th>

              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr key={user.id}>

                  <td>{user.name}</td>

                  <td>{user.email}</td>

                  <td>{user.role}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

      {activeTab === "stores" && (

        <div className="card shadow p-3">

          <div className="d-flex justify-content-end mb-3">

            <Link
              to="/add-store"
              className="btn btn-primary"
            >
              Add New Store
            </Link>

          </div>

          <table className="table table-bordered table-hover">

            <thead className="table-light">

              <tr>

                <th>Store Name</th>

                <th>Email</th>

                <th>Address</th>

              </tr>

            </thead>

            <tbody>

              {stores.map((store) => (

                <tr key={store.id}>

                  <td>{store.name}</td>

                  <td>{store.email}</td>

                  <td>{store.address}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default Dashboard;