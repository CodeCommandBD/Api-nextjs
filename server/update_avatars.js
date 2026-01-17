const mongoose = require("mongoose");
const userModel = require("./models/user.models");
require("dotenv").config();

const updateAvatars = async () => {
  try {
    // Connect to Database
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected for avatar update");

    // Find all users without a profile picture or with the old broken service
    const usersWithoutPicture = await userModel.find({
      $or: [
        { profilePicture: { $exists: false } },
        { profilePicture: "" },
        { profilePicture: null },
        { profilePicture: { $regex: /avatar\.iran\.liara\.run/ } },
      ],
    });

    console.log(`Found ${usersWithoutPicture.length} users to update`);

    // Update each user with ui-avatars.com based on their username
    for (const user of usersWithoutPicture) {
      user.profilePicture = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=random&size=200`;
      await user.save();
      console.log(`Updated ${user.username} with new avatar`);
    }

    console.log("Avatar update completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Avatar update failed:", error);
    process.exit(1);
  }
};

updateAvatars();
