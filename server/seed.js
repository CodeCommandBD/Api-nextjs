const mongoose = require("mongoose");
const userModel = require("./models/user.models");
require("dotenv").config(); // Should load from .env by default if in same dir

const seedUsers = async () => {
  try {
    // Connect to Database
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected for seeding");

    const users = [];
    for (let i = 1; i <= 25; i++) {
      users.push({
        username: `user${i}`,
        email: `user${i}@example.com`,
        password: "password123", // Will be hashed by pre-save hook
      });
    }

    // Clear existing users (optional, be careful!)
    // await userModel.deleteMany({});

    for (const user of users) {
      const newUser = new userModel(user);
      await newUser.save();
      console.log(`Created user: ${user.username}`);
    }

    console.log("Seeding completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedUsers();
