const Food = require("../models/Food");

const getFoods = async (req, res) => {
  try {
    const { search, category } = req.query;

    const filter = { isAvailable: true };

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    const foods = await Food.find(filter).sort({ createdAt: -1 });

    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: "Unable to retrieve foods" });
  }
};

const addFood = async (req, res) => {
  try {
    const { name, description, category, price, image } = req.body;

    if (
      typeof name !== "string" || !name.trim() ||
      typeof description !== "string" || !description.trim() ||
      typeof category !== "string" || !category.trim() ||
      !Number.isFinite(Number(price)) || Number(price) <= 0
    ) {
      return res.status(400).json({
        message: "Provide valid food details and a positive price"
      });
    }

    const food = await Food.create({
      name: name.trim(),
      description: description.trim(),
      category: category.trim(),
      price: Number(price),
      image
    });

    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: "Unable to add food" });
  }
};

const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.json(food);
  } catch (error) {
    res.status(400).json({ message: "Unable to update food" });
  }
};

const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.json({ message: "Food deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete food" });
  }
};

module.exports = { getFoods, addFood, updateFood, deleteFood };
