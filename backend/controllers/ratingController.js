const Rating = require("../models/Rating");

const submitRating = async (req, res) => {

  try {

    const { store_id, rating } = req.body;

    const user_id = req.user.id;

    const existingRating = await Rating.findOne({
      where: {
        user_id,
        store_id,
      },
    });

    if (existingRating) {

      existingRating.rating = rating;

      await existingRating.save();

      return res.status(200).json({
        message: "Rating Updated Successfully",
      });
    }

    await Rating.create({
      user_id,
      store_id,
      rating,
    });

    res.status(201).json({
      message: "Rating Submitted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  submitRating,
};