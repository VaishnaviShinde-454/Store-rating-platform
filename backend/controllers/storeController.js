
const Rating = require("../models/Rating");
const Store = require("../models/Store");

const addStore = async (req, res) => {

  try {

    const {
      name,
      email,
      address,
      owner_id,
    } = req.body;

    const store = await Store.create({
      name,
      email,
      address,
      owner_id,
    });

    res.status(201).json({
      message: "Store Added Successfully",
      store,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
const getStores = async (req, res) => {

  try {



    const stores = await Store.findAll();

    res.status(200).json({
      stores,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
const getAverageRating = async (req, res) => {

  try {

    const { store_id } = req.params;

    const ratings = await Rating.findAll({
      where: {
        store_id,
      },
    });

    if (ratings.length === 0) {

      return res.status(200).json({
        averageRating: 0,
      });
    }

    let total = 0;

    ratings.forEach((item) => {
      total += item.rating;
    });

    const average =
      total / ratings.length;

    res.status(200).json({
      averageRating: average,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
module.exports = {
  addStore,
  getStores,
  getAverageRating,
};