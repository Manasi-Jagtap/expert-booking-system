const Expert = require("../models/expert.js");

exports.getExperts = async (req, res) => {
  try {
    const { page = 1, search = "", category } = req.query;
    const limit = 5;

    let query = {
      name: { $regex: search, $options: "i" }
    };

    if (category) query.category = category;

    const experts = await Expert.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({experts});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getExpertById = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);
    res.json({expert});
  } catch (err) {
    res.status(404).json({ message: "Expert not found" });
  }
};