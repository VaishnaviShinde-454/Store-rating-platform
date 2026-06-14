const express = require("express");

const cors = require("cors");

require("dotenv").config();

const sequelize = require("./config/db");

const User = require("./models/User");
const Store = require("./models/Store");
const Rating = require("./models/Rating");

const authRoutes = require("./routes/authRoutes");
const storeRoutes = require("./routes/storeRoutes");
const ratingRoutes = require("./routes/ratingRoutes");

const authMiddleware =
  require("./middleware/authMiddleware");

const roleMiddleware =
  require("./middleware/roleMiddleware");

const app = express();

app.use(cors());

app.use(express.json());

/*
========================
API ROUTES
========================
*/

app.use("/api/auth", authRoutes);

app.use("/api/store", storeRoutes);

app.use("/api/rating", ratingRoutes);

/*
========================
TEST ROUTE
========================
*/

app.get("/", (req, res) => {

  res.send("API Running Successfully");
});

/*
========================
PROTECTED PROFILE ROUTE
========================
*/

app.get(
  "/profile",

  authMiddleware,

  (req, res) => {

    res.status(200).json({

      message:
        "Protected Profile Access",

      user: req.user,
    });
  }
);

/*
========================
ADMIN ROUTE
========================
*/

app.get(
  "/admin",

  authMiddleware,

  roleMiddleware("admin"),

  (req, res) => {

    res.status(200).json({

      message: "Welcome Admin",
    });
  }
);

/*
========================
DASHBOARD STATS API
========================
*/

app.get(
  "/api/dashboard/stats",

  async (req, res) => {

    try {

      const totalUsers =
        await User.count();

      const totalStores =
        await Store.count();

      const totalRatings =
        await Rating.count();

      res.status(200).json({

        totalUsers,
        totalStores,
        totalRatings,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message: "Server Error",
      });
    }
  }
);

/*
========================
DATABASE CONNECTION
========================
*/

sequelize.authenticate()

  .then(() => {

    console.log(
      "Database Connected Successfully"
    );
  })

  .catch((error) => {

    console.log(error);
  });

/*
========================
DATABASE SYNC
========================
*/

sequelize.sync()

  .then(() => {

    console.log(
      "Tables Created Successfully"
    );
  });

/*
========================
SERVER START
========================
*/

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );
});