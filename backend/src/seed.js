require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Food = require("./models/Food");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Create admin account if it does not exist
    const adminEmail = process.env.ADMIN_EMAIL;

    if (!adminEmail || !process.env.ADMIN_PASSWORD) {
      throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required");
    }

    const existingAdmin = await User.findOne({
      email: adminEmail.toLowerCase()
    });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(
        process.env.ADMIN_PASSWORD,
        12
      );

      await User.create({
        name: "FoodExpress Admin",
        email: adminEmail.toLowerCase(),
        password: hashedPassword,
        role: "admin"
      });

      console.log("Admin account created");
    } else {
      console.log("Admin account already exists");
    }

    // Add sample foods only if the collection is empty
    if (await Food.countDocuments() === 0) {
      await Food.insertMany([
        {
          name: "Classic Veg Burger",
          description: "Fresh vegetable patty with cheese and sauce",
          category: "Burgers",
          price: 149,
          image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
          isAvailable: true
        },
        {
          name: "Margherita Pizza",
          description: "Classic pizza with cheese and tomato",
          category: "Pizza",
          price: 249,
          image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600",
          isAvailable: true
        },
        {
          name: "Paneer Biryani",
          description: "Aromatic rice with delicious paneer",
          category: "Indian",
          price: 199,
          image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
          isAvailable: true
        },
        {
          name: "French Fries",
          description: "Crispy golden potato fries",
          category: "Snacks",
          price: 99,
          image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
          isAvailable: true
        },
        {
          name: "Chocolate Brownie",
          description: "Rich chocolate dessert",
          category: "Desserts",
          price: 129,
          image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
          isAvailable: true
        },
        {
          name: "Cold Coffee",
          description: "Chilled creamy coffee",
          category: "Drinks",
          price: 119,
          image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
          isAvailable: true
        }
      ]);

      console.log("Sample food items created");
    } else {
      console.log("Food collection already contains data");
    }

    await mongoose.disconnect();
    console.log("Seed completed successfully");
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedData();
