import { useEffect, useState } from "react";

import axios from "axios";

function Home() {

  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [averageRatings, setAverageRatings]
  = useState({});
  const [ratings, setRatings] = useState({});

  const fetchStores = async () => {

    try {

      const response = await axios.get(
       `http://localhost:5000/api/store?search=${search}`
      );

      setStores(response.data.stores);
      response.data.stores.forEach(
  (store) => {
    fetchAverageRating(store.id);
  }
);
    } catch (error) {

      console.log(error);
    }
  };
  const fetchAverageRating = async (
  storeId
) => {

  try {

    const response = await axios.get(
      `http://localhost:5000/api/store/average/${storeId}`
    );

    setAverageRatings((prev) => ({
      ...prev,
      [storeId]:
        response.data.averageRating,
    }));

  } catch (error) {

    console.log(error);
  }
};
  useEffect(() => {

    fetchStores();

  }, [search]);

  const handleChange = (e, storeId) => {

    setRatings({
      ...ratings,
      [storeId]: e.target.value,
    });
  };

  const submitRating = async (storeId) => {

    try {

      const token =
        localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/rating/submit",

        {
          store_id: storeId,
          rating: ratings[storeId],
        },

        {
          headers: {
            authorization: token,
          },
        }
      );

      alert("Rating Submitted");

    } catch (error) {

      console.log(error);

      alert("Rating Failed");
    }
  };

  return (

    <div className="container mt-4">

      <h1 className="text-center mb-4">
        All Stores
      </h1>
      <input
  type="text"
  placeholder="Search Stores"
  className="form-control mb-4"
  onChange={(e) =>
    setSearch(e.target.value)
  }
/>

      <div className="row">

        {
          stores.map((store) => (

            <div
              className="col-md-4"
              key={store.id}
            >

              <div className="card shadow p-3 mb-4">

                <h3>{store.name}</h3>

                <p>
                  <strong>Email:</strong>
                  {" "}
                  {store.email}
                </p>

                <p>
                  <strong>Address:</strong>
                  {" "}
                  {store.address}
                </p>
                <p>
                  <strong> Avarage Rating:</strong>
                  {" "}
                  ⭐
                  {
                    averageRatings[store.id] || 0                  }
                </p>

                <input
                  type="number"
                  min="1"
                  max="5"
                  className="form-control mb-2"
                  placeholder="Rate 1-5"
                  onChange={(e) =>
                    handleChange(e, store.id)
                  }
                />

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    submitRating(store.id)
                  }
                >
                  Submit Rating
                </button>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Home;